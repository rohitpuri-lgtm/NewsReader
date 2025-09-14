import React, { useState } from 'react';
import {
  View,
  FlatList,
  Text,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { useNewsApi } from '../hooks/accessNewsApi';
import NewsItem from '../components/newsItem';
import { newsTextStyles as styles } from './style';

const HomeScreen: React.FC = () => {
  const [refreshing, setRefreshing] = useState(false);
  const [page, setPage] = useState(1);
  const { newsData, loading, error, refetch } = useNewsApi(page);

  const handleRefresh = async () => {
    setRefreshing(true);
    setPage(1);
    await refetch();
    setRefreshing(false);
  };

  const handleLoadMore = async () => {
    if (!loading) {
      setPage(prevPage => prevPage + 1);
    }
  };

  if (loading && !refreshing && page === 1) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text>{error}</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={newsData}
      keyExtractor={(item, index) => index.toString()}
      renderItem={({ item }) => <NewsItem news={item} />}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
      }
      onEndReached={handleLoadMore}
      onEndReachedThreshold={0.5}
      initialNumToRender={10}
      maxToRenderPerBatch={10}
      removeClippedSubviews={false}
      ListFooterComponent={
        loading && page > 1 ? (
          <ActivityIndicator size="small" color="#0000ff" />
        ) : null
      }
      ListEmptyComponent={() => !loading && <Text>No articles found.</Text>}
    />
  );
};

export default HomeScreen;
