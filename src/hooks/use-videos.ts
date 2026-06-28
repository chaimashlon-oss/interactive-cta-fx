import { useState, useEffect } from 'react';

export interface Video {
  id: string;
  title: string;
  description: string;
  url: string;
  thumbnail: string;
  category: string;
  duration?: string;
  views?: string;
  likes?: string;
}

const STORAGE_KEY = 'vantage_videos';

const defaultVideos: Video[] = [
  {
    id: 'v1',
    title: 'Vantage Brand Film 2024',
    description: 'A cinematic journey through the essence of modern luxury.',
    url: 'https://vimeo.com/832163459',
    thumbnail: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/8a4e1d72-df63-4e99-874a-7229319d00a6/vantage-brand-film-2024-d2e74288-1781962878107.webp',
    category: 'cinematic',
    duration: '3:45',
    views: '12K',
    likes: '1.2K'
  },
  {
    id: 'v2',
    title: 'The Urban Collection',
    description: 'Exploring the heights of metropolitan living and architectural brilliance.',
    url: 'https://vimeo.com/832163459',
    thumbnail: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/8a4e1d72-df63-4e99-874a-7229319d00a6/the-urban-collection-6f9479ca-1781962878401.webp',
    category: 'cinematic',
    duration: '2:15',
    views: '8K',
    likes: '950'
  }
];

export const useVideos = () => {
  const [videos, setVideos] = useState<Video[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setVideos(parsed);
        } else {
          setVideos(defaultVideos);
        }
      } catch (e) {
        setVideos(defaultVideos);
      }
    } else {
      setVideos(defaultVideos);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultVideos));
    }
  }, []);

  const saveVideos = (newVideos: Video[]) => {
    setVideos(newVideos);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newVideos));
  };

  const addVideo = (video: Omit<Video, 'id'>) => {
    const newVideo = { ...video, id: Date.now().toString() };
    saveVideos([...videos, newVideo]);
  };

  const updateVideo = (id: string, data: Partial<Video>) => {
    saveVideos(videos.map(v => v.id === id ? { ...v, ...data } : v));
  };

  const deleteVideo = (id: string) => {
    saveVideos(videos.filter(v => v.id !== id));
  };

  return { videos, addVideo, updateVideo, deleteVideo };
};
