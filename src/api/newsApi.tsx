import { NewsResponse } from '../models/news';
import { networkClient } from './networkClient';

export const getNewsData = async (page: number = 1, pageSize: number = 10) => {
  const res = await networkClient.get<NewsResponse>('/top-headlines', {
    params: {
      page,
      pageSize,
    },
  });
  return res.data;
};
