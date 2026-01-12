// API Configuration
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

// Image URL helper
export const getImageUrl = (path) => {
  if (!path) return 'https://via.placeholder.com/400x300?text=Farm+Image';
  if (path.startsWith('http')) return path;
  return `${API_BASE_URL}${path}`;
};


