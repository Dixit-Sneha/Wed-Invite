import type { MetadataRoute } from 'next';
import weddingData from '@/data/weddingData.json';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: weddingData.meta.title,
    short_name: weddingData.meta.initials,
    description: weddingData.meta.description,
    start_url: '/',
    display: 'standalone',
    background_color: '#FBF5EC',
    theme_color: '#B98F51',
  };
}
