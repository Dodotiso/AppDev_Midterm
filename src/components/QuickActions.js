import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

const QuickActions = ({ onProfilePress, onSettingsPress, onNotificationsPress, onHelpPress }) => {
  const actions = [
    { icon: '👤', label: 'Profile', onPress: onProfilePress, color: '#fef3c7' },
    { icon: '⚙️', label: 'Settings', onPress: onSettingsPress, color: '#e0f2fe' },
    { icon: '🔔', label: 'Notifications', onPress: onNotificationsPress, color: '#fce7f3' },
    { icon: '❓', label: 'Help', onPress: onHelpPress, color: '#dcfce7' },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Quick Actions</Text>
      <View style={styles.grid}>
        {actions.map((action, index) => (
          <TouchableOpacity 
            key={index}
            style={styles.actionCard}
            onPress={action.onPress}
          >
            <View style={[styles.iconContainer, { backgroundColor: action.color }]}>
              <Text style={styles.iconText}>{action.icon}</Text>
            </View>
            <Text style={styles.actionText}>{action.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 15,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  actionCard: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 15,
    width: '48%',
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  iconText: {
    fontSize: 24,
  },
  actionText: {
    fontSize: 14,
    color: '#475569',
    fontWeight: '500',
  },
});

export default QuickActions;

// // In HomeScreen.js, import QuickActions
// import QuickActions from '../components/QuickActions';

// // And use it like this:
// <QuickActions 
//   onProfilePress={() => navigation.navigate(ROUTES.PROFILE)}
//   onSettingsPress={() => console.log('Settings')}
//   onNotificationsPress={() => console.log('Notifications')}
//   onHelpPress={() => console.log('Help')}
// />