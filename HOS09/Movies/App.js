
import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';

const API_URL = 'https://reactnative.dev/movies.json';

export default function App() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchMovies = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error('Unable to fetch movies.');
      }

      const result = await response.json();

      setMovies(result.movies);
    } catch (err) {
      setError(err.message || 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  const renderMovie = ({ item, index }) => (
    <View style={styles.movieCard}>
      <View style={styles.numberContainer}>
        <Text style={styles.number}>{index + 1}</Text>
      </View>

      <View style={styles.movieDetails}>
        <Text style={styles.movieTitle}>
          {item.title}
        </Text>

        <Text style={styles.movieYear}>
          Release Year: {item.releaseYear}
        </Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <Text style={styles.heading}>Movies Collection</Text>

        <Text style={styles.subtitle}>
          Movies fetched from a remote JSON API
        </Text>
      </View>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#5146A5" />
          <Text style={styles.message}>Loading movies...</Text>
        </View>
      ) : error ? (
        <View style={styles.center}>
          <Text style={styles.error}>{error}</Text>

          <Text style={styles.retry} onPress={fetchMovies}>
            Tap here to try again
          </Text>
        </View>
      ) : (
        <FlatList
          data={movies}
          keyExtractor={(item) => item.id}
          renderItem={renderMovie}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F8',
  },

  header: {
    padding: 24,
    backgroundColor: '#5146A5',
  },

  heading: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  subtitle: {
    fontSize: 14,
    color: '#E5E1FF',
    marginTop: 8,
  },

  list: {
    padding: 16,
  },

  movieCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 18,
    marginBottom: 14,
    borderRadius: 12,
    elevation: 3,
  },

  numberContainer: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#E9E6FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },

  number: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#5146A5',
  },

  movieDetails: {
    flex: 1,
  },

  movieTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#222222',
  },

  movieYear: {
    fontSize: 14,
    color: '#666666',
    marginTop: 7,
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  message: {
    marginTop: 12,
    color: '#555555',
  },

  error: {
    color: 'red',
    fontSize: 16,
    textAlign: 'center',
  },

  retry: {
    color: '#5146A5',
    marginTop: 15,
    fontWeight: 'bold',
  },
});
