/**
 * Chat service. Kept separate from the UI so the same components can be
 * pointed at Amazon Bedrock (via API Gateway + Lambda) later without changes.
 */
import { api, USE_MOCK_API } from './api';
import * as mock from './mockService';

export async function getConversations() {
  if (USE_MOCK_API) return mock.mockGetConversations();
  return api.get('/conversations');
}

export async function getConversation(id) {
  if (USE_MOCK_API) {
    const conversations = await mock.mockGetConversations();
    const found = conversations.find((c) => c.id === id);
    if (!found) throw new Error(`Conversation ${id} not found`);
    return found;
  }
  return api.get(`/conversations/${id}`);
}

/**
 * POST /chat
 * request:  { conversationId, message, documentIds }
 * response: { conversationId, answer, sources: [{documentId, documentName, page, excerpt}] }
 */
export async function sendMessage({ conversationId, message, documentIds = [] }) {
  if (USE_MOCK_API) return mock.mockSendMessage({ message, documentIds });
  return api.post('/chat', { conversationId, message, documentIds });
}
