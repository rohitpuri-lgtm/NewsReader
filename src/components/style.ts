import { StyleSheet } from 'react-native';

export const newsItemStyles = StyleSheet.create({
  container: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  image: {
    width: '100%',
    height: 200,
    borderRadius: 10,
    marginBottom: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  author: {
    fontSize: 14,
    fontStyle: 'italic',
    marginBottom: 5,
  },
  publishedAt: {
    fontSize: 12,
    color: '#555',
    marginBottom: 10,
  },
  description: {
    fontSize: 14,
    color: '#333',
  },
});
