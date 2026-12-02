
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

const API_URL =
  'https://mdn.github.io/learning-area/javascript/oojs/json/superheroes.json';

export default function App() {
  const [heroes, setHeroes] = useState([]);
  const [squadName, setSquadName] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchHeroes = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error('Unable to fetch superheroes.');
      }

      const result = await response.json();

      setSquadName(result.squadName);
      setHeroes(result.members);
    } catch (err) {
      setError(err.message || 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHeroes();
  }, []);

  const renderHero = ({ item, index }) => (
    <View style={styles.heroCard}>
      <View style={styles.heroHeader}>
        <View style={styles.numberContainer}>
          <Text style={styles.number}>{index + 1}</Text>
        </View>

        <Text style={styles.heroName}>{item.name}</Text>
      </View>

      <View style={styles.divider} />

      <Text style={styles.detail}>
        Age: {item.age}
      </Text>

      <Text style={styles.detail}>
        Secret Identity: {item.secretIdentity}
      </Text>

      <Text style={styles.powerHeading}>
        Special Powers:
      </Text>

      {item.powers.map((power, powerIndex) => (
        <Text key={powerIndex} style={styles.power}>
          • {power}
        </Text>
      ))}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      <View style={styles.header}>
        <Text style={styles.heading}>Superheroes</Text>

        <Text style={styles.subtitle}>
          {squadName || 'Discover the superhero squad'}
        </Text>
      </View>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#E04B4B" />
          <Text style={styles.message}>
            Loading superheroes...
          </Text>
        </View>
      ) : error ? (
        <View style={styles.center}>
          <Text style={styles.error}>{error}</Text>

          <Text style={styles.retry} onPress={fetchHeroes}>
            Tap here to try again
          </Text>
        </View>
      ) : (
        <FlatList
          data={heroes}
          keyExtractor={(item) => item.name}
          renderItem={renderHero}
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
    backgroundColor: '#F4F5F9',
  },

  header: {
    backgroundColor: '#242C3B',
    padding: 24,
  },

  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  subtitle: {
    fontSize: 15,
    color: '#F4B6B6',
    marginTop: 8,
  },

  list: {
    padding: 16,
  },

  heroCard: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 14,
    marginBottom: 16,
    elevation: 4,
    borderLeftWidth: 5,
    borderLeftColor: '#E04B4B',
  },

  heroHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  numberContainer: {
    width: 35,
    height: 35,
    borderRadius: 18,
    backgroundColor: '#FFE4E4',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  number: {
    color: '#C83232',
    fontWeight: 'bold',
    fontSize: 16,
  },

  heroName: {
    flex: 1,
    fontSize: 19,
    fontWeight: 'bold',
    color: '#242C3B',
  },

  divider: {
    height: 2,
    backgroundColor: '#E04B4B',
    marginVertical: 13,
  },

  detail: {
    fontSize: 14,
    color: '#444444',
    marginBottom: 8,
  },

  powerHeading: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#242C3B',
    marginTop: 7,
    marginBottom: 6,
  },

  power: {
    fontSize: 14,
    color: '#555555',
    marginBottom: 5,
    paddingLeft: 5,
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
    textAlign: 'center',
  },

  retry: {
    color: '#C83232',
    marginTop: 15,
    fontWeight: 'bold',
  },
});
