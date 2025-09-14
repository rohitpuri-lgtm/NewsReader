import React from 'react';
import { View, Text, Image } from 'react-native';
import { News } from '../models/news';
import { newsItemStyles as styles } from './style'; // Import styles

interface NewsItemProps {
  news: News;
}

const NewsItem: React.FC<NewsItemProps> = ({ news }) => {
  return (
    <View style={styles.container}>
      {news.urlToImage && (
        <Image source={{ uri: news.urlToImage }} style={styles.image} />
      )}
      <Text style={styles.title}>{news.title}</Text>
      {news.author && <Text style={styles.author}>By: {news.author}</Text>}
      {news.publishedAt && (
        <Text style={styles.publishedAt}>
          Published: {new Date(news.publishedAt).toLocaleDateString()}
        </Text>
      )}
      <Text style={styles.description}>{news.description}</Text>
    </View>
  );
};

export default NewsItem;
