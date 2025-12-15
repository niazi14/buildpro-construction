import axios from 'axios';

const UNSPLASH_ACCESS_KEY = 'your_unsplash_access_key_here'; // Replace with your actual key

export const unsplashService = {
  searchImages: async (query, perPage = 10) => {
    try {
      const response = await axios.get('https://api.unsplash.com/search/photos', {
        params: {
          query,
          per_page: perPage,
        },
        headers: {
          Authorization: `Client-ID ${UNSPLASH_ACCESS_KEY}`,
        },
      });
      return response.data.results.map(img => ({
        id: img.id,
        url: img.urls.regular,
        thumb: img.urls.thumb,
        description: img.description || img.alt_description,
      }));
    } catch (error) {
      console.error('Error fetching images from Unsplash:', error);
      return [];
    }
  },
};
