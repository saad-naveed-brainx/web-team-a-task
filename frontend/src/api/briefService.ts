const API_BASE_URL = 'http://localhost:3000'; // Match your NestJS port

interface BriefSubmissionResponse {
  briefId: string;
  ambiguities?: string[];
  tasks?: string[];
}

export const submitBrief = async (text: string): Promise<BriefSubmissionResponse> => {
  const response = await fetch(`${API_BASE_URL}/brief`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ text }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || 'Failed to resolve ambiguities');
  }

  return response.json();
};

export const resolveAmbiguities = async (briefId: string, resolutions: { ambiguity: string; clarification: string }[]): Promise<BriefSubmissionResponse> => {
  const response = await fetch(`${API_BASE_URL}/brief/resolve-ambiguities`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ briefId, resolutions }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || 'Failed to resolve ambiguities');
  }

  return response.json();
};