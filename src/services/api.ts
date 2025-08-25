const API_BASE_URL = 'https://ragapp-backend-33458207980.asia-south1.run.app';
const API_TOKEN = '5b6105937b7cc769e46557d6241353e800d99cb57def59fd962d1d6ea8fcf736';

export interface FileItem {
  document_id: string;
  file_name: string;
  chunks_count: number;
  created_at: number;
  status: string;
}

export const getDocuments = async (): Promise<FileItem[]> => {
  const response = await fetch(`${API_BASE_URL}/api/v1/documents`, {
    headers: {
      'Authorization': `Bearer ${API_TOKEN}`
    }
  });
  if (!response.ok) {
    throw new Error('Failed to fetch documents');
  }
  const data = await response.json();
  return data.documents;
};

export const uploadDocument = async (file: File): Promise<any> => {
  const formData = new FormData();
  formData.append('file', file);

  const response = await fetch(`${API_BASE_URL}/api/v1/documents/upload`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${API_TOKEN}`
    },
    body: formData
  });

  if (!response.ok) {
    throw new Error('Failed to upload document');
  }

  return response.json();
};

export const askQuestion = async (document_id: string, questions: string[]): Promise<any> => {
  const response = await fetch(`${API_BASE_URL}/api/v1/hackrx/run`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${API_TOKEN}`
    },
    body: JSON.stringify({ document_id, questions })
  });

  if (!response.ok) {
    throw new Error('Failed to ask question');
  }

  return response.json();
};

export const globalSearch = async (query: string): Promise<any> => {
  const response = await fetch(`${API_BASE_URL}/api/v1/query/global`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${API_TOKEN}`
    },
    body: JSON.stringify({ query, top_k: 10, max_docs: 5 })
  });

  if (!response.ok) {
    throw new Error('Failed to perform global search');
  }

  return response.json();
};

export const searchDocument = async (document_id: string, query: string): Promise<any> => {
  const response = await fetch(`${API_BASE_URL}/api/v1/documents/${document_id}/search?query=${query}&top_k=5`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${API_TOKEN}`
    }
  });

  if (!response.ok) {
    throw new Error('Failed to search document');
  }

  return response.json();
};