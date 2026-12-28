import { API_URL } from './api';

const API_BASE = `${API_URL}/roadmaps`;

export async function saveRoadmap(roadmapData) {
  const token = localStorage.getItem('authToken');
  const res = await fetch(API_BASE, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(roadmapData),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Failed to save roadmap');
  return data;
}

export async function getRoadmaps() {
  const token = localStorage.getItem('authToken');
  const res = await fetch(API_BASE, {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Failed to fetch roadmaps');
  return data;
}

export async function deleteRoadmap(id) {
  const token = localStorage.getItem('authToken');
  const res = await fetch(`${API_BASE}/${id}`, {
    method: 'DELETE',
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Failed to delete roadmap');
  return data;
}
