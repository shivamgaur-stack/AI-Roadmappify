import { API_URL } from './api';

export async function generateRoadmap(profileData) {
  const token = localStorage.getItem('authToken');

  try {
    const response = await fetch(`${API_URL}/roadmaps/generate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ profileData })
    });

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      throw new Error(errData.error || 'Failed to generate roadmap');
    }

    return await response.json();
  } catch (error) {
    throw error;
  }
}
