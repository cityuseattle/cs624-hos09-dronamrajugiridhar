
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

const BASE_URL = 'https://cityutodoapi.azurewebsites.net';

// Changed this to 'list' for Example 1.
// Changed this to 'single' for Example 2.
const VIEW_MODE = 'single';

export default function App() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchTodos = async () => {
    try {
      setLoading(true);
      setError('');

      const endpoint =
        VIEW_MODE === 'single'
          ? `${BASE_URL}/todos/5`
          : `${BASE_URL}/todos`;

      const response = await fetch(endpoint);

      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }

      const result = await response.json();

      if (VIEW_MODE === 'single') {
        setTodos([result]);
      } else {
        setTodos(Array.isArray(result) ? result : []);
      }

    } catch (err) {
      setError(err.message || 'Unable to retrieve Todos.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const renderTodo = ({ item }) => (
    <View style={styles.todoCard}>
      <Text style={styles.todoTitle}>
        ID: {item._id}
      </Text>

      <Text style={styles.detail}>
        Title: {item.title || 'Not available'}
      </Text>

      <Text style={styles.detail}>
        Index: {item.todoIndex ?? 'Not available'}
      </Text>

      <Text style={styles.detail}>
        Complete: {String(item.complete)}
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <Text style={styles.heading}>
          {VIEW_MODE === 'single'
            ? 'Single Todo'
            : 'My Todo List'}
        </Text>

        <Text style={styles.subtitle}>
          Data retrieved from Azure REST API
        </Text>
      </View>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#5146A5" />
          <Text style={styles.message}>
            Loading Todos...
          </Text>
        </View>
      ) : error ? (
        <View style={styles.center}>
          <Text style={styles.error}>{error}</Text>
        </View>
      ) : (
        <FlatList
          data={todos}
          keyExtractor={(item, index) =>
            item._id || String(index)
          }
          renderItem={renderTodo}
          contentContainerStyle={styles.list}
          ListEmptyComponent={
            <Text style={styles.message}>
              No Todo records found.
            </Text>
          }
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
    backgroundColor: '#5146A5',
    padding: 24,
  },

  heading: {
    color: '#FFFFFF',
    fontSize: 27,
    fontWeight: 'bold',
  },

  subtitle: {
    color: '#E5E1FF',
    fontSize: 14,
    marginTop: 8,
  },

  list: {
    padding: 16,
  },

  todoCard: {
    backgroundColor: '#FFFFFF',
    padding: 17,
    marginBottom: 13,
    borderRadius: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#5146A5',
    elevation: 3,
  },

  todoTitle: {
    fontSize: 13,
    color: '#777777',
    marginBottom: 7,
  },

  detail: {
    fontSize: 15,
    color: '#292929',
    marginBottom: 6,
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  message: {
    color: '#666666',
    marginTop: 12,
  },

  error: {
    color: 'red',
    textAlign: 'center',
  },
});
