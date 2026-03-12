import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';

import { useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';

import { ROUTES } from '../utils';
import { resetLogin } from '../app/reducers/auth';

const HomeScreen = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();

  const { data } = useSelector(state => state.auth);

  const handleLogout = () => {
    dispatch(resetLogin());
  };

  return (
    <SafeAreaView style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.welcomeText}>
          Welcome back,
        </Text>

        <Text style={styles.username}>
          {data?.username}
        </Text>
      </View>


      {/* MAIN CARD */}
      <View style={styles.card}>

        <Text style={styles.cardTitle}>
          Dashboard
        </Text>

        <Text style={styles.cardSubtitle}>
          You're successfully logged in.
        </Text>


        {/* PROFILE BUTTON */}
        <TouchableOpacity
          style={styles.profileButton}
          onPress={() => navigation.navigate(ROUTES.PROFILE)}
        >
          <Text style={styles.profileText}>
            Go to Profile
          </Text>
        </TouchableOpacity>

      </View>


      {/* LOGOUT BUTTON */}
      <TouchableOpacity
        style={styles.logoutButton}
        onPress={handleLogout}
      >
        <Text style={styles.logoutText}>
          Logout
        </Text>
      </TouchableOpacity>

    </SafeAreaView>
  );
};

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#f1f5f9',
    paddingHorizontal: 25,
  },

  header: {
    marginTop: 40,
    marginBottom: 40,
  },

  welcomeText: {
    fontSize: 20,
    color: '#64748b',
  },

  username: {
    fontSize: 34,
    fontWeight: 'bold',
    color: '#c45114',
  },

  card: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 30,

    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,

    elevation: 5,
  },

  cardTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  cardSubtitle: {
    fontSize: 16,
    color: '#64748b',
    marginBottom: 25,
  },

  profileButton: {
    backgroundColor: '#c45114',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
  },

  profileText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },

  logoutButton: {
    marginTop: 40,
    backgroundColor: '#ef4444',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
  },

  logoutText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },

});

export default HomeScreen;