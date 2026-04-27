import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

// ============================================
// CUSTOM COMPONENT: GreetingCard
// Purpose: Displays a personalized greeting card with user info
// Created for: HomeScreen integration
// ============================================

const GreetingCard = ({ username, email, memberSince }) => {
  // Get current hour to show appropriate greeting
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <View style={styles.container}>
      {/* Greeting Section */}
      <View style={styles.greetingSection}>
        <Text style={styles.greetingText}>
          {getGreeting()}!
        </Text>
        <Text style={styles.usernameText}>
          {username}
        </Text>
      </View>

      {/* User Details Section */}
      <View style={styles.detailsSection}>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Email:</Text>
          <Text style={styles.detailValue}>{email}</Text>
        </View>
        
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Member Since:</Text>
          <Text style={styles.detailValue}>{memberSince}</Text>
        </View>
      </View>

      {/* Status Badge */}
      <View style={styles.statusBadge}>
        <Text style={styles.statusText}>✓ Active Member</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 20,
    marginVertical: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  greetingSection: {
    marginBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
    paddingBottom: 10,
  },
  greetingText: {
    fontSize: 18,
    color: '#64748b',
    marginBottom: 5,
  },
  usernameText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#c45114',
  },
  detailsSection: {
    marginBottom: 15,
  },
  detailRow: {
    flexDirection: 'row',
    marginVertical: 5,
  },
  detailLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#475569',
    width: 100,
  },
  detailValue: {
    fontSize: 14,
    color: '#1e293b',
    flex: 1,
  },
  statusBadge: {
    backgroundColor: '#22c55e',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  statusText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
});

export default GreetingCard;