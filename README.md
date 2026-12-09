# DocPilot AI

**Your documents. One intelligent assistant.**

An AI-powered document intelligence and knowledge assistant frontend. Built with React, Vite, JavaScript, Tailwind CSS v4, React Router and Lucide icons.

## Getting started

```bash
npm install
npm run dev        # development server (http://localhost:5173)
npm run build      # production build (dist/)
npm run preview    # preview the production build
```

## Environment variables

Copy `.env.example` to `.env`:

| Variable | Purpose |
|---|---|
| `VITE_USE_MOCK_API` | `true` = fully demonstrable demo mode (sample documents, mock chat, mock analysis). `false` = call the real backend. |
| `VITE_API_BASE_URL` | Base URL of the deployed Amazon API Gateway (e.g. `https://xxxx.execute-api.eu-west-1.amazonaws.com/prod`). |

**Never place AWS credentials in frontend code or environment files.** The backend holds all AWS access.

## Architecture

```
src/
  components/
    layout/       App shell (Sidebar, Topbar, AppLayout)
    chat/         ChatPanel, ChatMessage, ChatInput, SourceCitation, SuggestedPrompts
    documents/     DocumentCard, DocumentTable, DocumentUploader, DocumentPreview,
                  DocumentMetadata, ProcessingStatus
    analysis/     AnalysisSelector, AnalysisResults, DocumentComparison
    common/       Button, Modal, EmptyState, LoadingState, ErrorState,
                  StatusBadge, FileTypeIcon
  pages/          Dashboard, Documents, DocumentWorkspace, Assistant,
                  Analysis, Search, Settings
  services/       api.js (HTTP layer), chatService, documentService,
                  analysisService, searchService, mockService
  data/           mockDocuments, mockConversations, mockAnalysis, mockChat
  context/        AppContext (documents + conversations state)
  utils/          format, markdown
```

### Mock mode

When `VITE_USE_MOCK_API=true` the service layer returns sample data with
realistic delays. The app persists demo session state (uploaded documents,
conversations) in `sessionStorage`. A **DEMO MODE** badge is shown in the
top bar. If a real API request fails in live mode, the error is surfaced —
mock responses are never used as a silent fallback.

### Future backend contract (implemented separately with Python/Boto3/Lambda/API Gateway/Bedrock)

| Endpoint | Purpose |
|---|---|
| `POST /documents/upload-url` | Presigned S3 upload URL |
| `POST /documents/complete` | Notify upload completion → start ingestion |
| `GET /documents` | List documents |
| `GET /documents/{id}` | Document details |
| `POST /chat` | Assistant message (answer + sources from Bedrock Knowledge Bases) |
| `GET /conversations` | Conversation history |
| `GET /conversations/{id}` | Individual conversation |
| `POST /documents/{id}/analyze` | Run an analysis operation |
| `POST /documents/compare` | Compare two documents |

The UI is wired to `src/services/*` only, so switching from mock to the real
backend requires no UI changes.

## Notes

- Sample documents are illustrative records; no files are uploaded to S3 in demo mode.
- Search in demo mode is keyword search over sample content, not semantic search.
- Citations in demo mode are sample data; in production they come from Bedrock Knowledge Base retrieval metadata.
