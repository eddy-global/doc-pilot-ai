/**
 * Search service.
 * Mock mode performs keyword search over the local sample data.
 * The real implementation will use Amazon Bedrock Knowledge Bases
 * (semantic retrieval) exposed through API Gateway.
 */
import { USE_MOCK_API } from './api';
import * as mock from './mockService';

export async function searchDocuments(query) {
  if (USE_MOCK_API) return mock.mockSearch(query);
  // Semantic search endpoint (to be defined with the backend team).
  throw new Error('Real search endpoint not configured yet.');
}
