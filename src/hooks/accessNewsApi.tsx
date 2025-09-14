import { useEffect, useState, useCallback } from 'react';
import { News } from '../models/news';
import { getNewsData } from '../api/newsApi';

export const useNewsApi = (page: number = 1, pageSize: number = 10) => {
  const [newsData, setNewsData] = useState<News[] | []>([]); // Store articles as an array
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchNews = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getNewsData(page, pageSize);
      setNewsData(prevNews =>
        page === 1
          ? data.articles ?? []
          : [...prevNews, ...(data.articles ?? [])],
      );
      setError(null);
    } catch (err) {
      setError('Failed to fetch news articles.');
    } finally {
      setLoading(false);
    }
  }, [page, pageSize]);

  useEffect(() => {
    fetchNews();
  }, [fetchNews]);

  return { newsData, loading, error, refetch: fetchNews };
};
