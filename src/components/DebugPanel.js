import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  ScrollView,
  Dimensions,
} from 'react-native';
import { useSelector } from 'react-redux';

const { height } = Dimensions.get('window');

const DebugPanel = () => {
  const [visible, setVisible] = useState(false);
  const [logs, setLogs] = useState([]);
  const auth = useSelector(state => state.auth);

  // Capture console logs
  useEffect(() => {
    const originalConsoleLog = console.log;
    console.log = (...args) => {
      originalConsoleLog(...args);
      setLogs(prev => [...prev, args.join(' ')].slice(-50));
    };
    
    return () => {
      console.log = originalConsoleLog;
    };
  }, []);

  if (!__DEV__) return null;

  return (
    <>
      {/* Floating Debug Button */}
      <TouchableOpacity
        style={styles.debugButton}
        onPress={() => setVisible(true)}
      >
        <Text style={styles.debugButtonText}>🐛</Text>
      </TouchableOpacity>

      {/* Debug Modal */}
      <Modal
        visible={visible}
        transparent
        animationType="slide"
        onRequestClose={() => setVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.title}>🔍 Auth Debugger</Text>
            
            {/* Auth State */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Current Auth State:</Text>
              <View style={styles.stateRow}>
                <Text style={styles.label}>isLoggedIn:</Text>
                <Text style={[styles.value, !!auth.data && styles.success]}>
                  {String(!!auth.data)}
                </Text>
              </View>
              <View style={styles.stateRow}>
                <Text style={styles.label}>isLoading:</Text>
                <Text style={[styles.value, auth.isLoading && styles.warning]}>
                  {String(auth.isLoading)}
                </Text>
              </View>
              <View style={styles.stateRow}>
                <Text style={styles.label}>isError:</Text>
                <Text style={[styles.value, auth.isError && styles.error]}>
                  {String(auth.isError)}
                </Text>
              </View>
              <View style={styles.stateRow}>
                <Text style={styles.label}>User Data:</Text>
                <Text style={styles.value}>
                  {auth.data ? JSON.stringify(auth.data, null, 2) : 'null'}
                </Text>
              </View>
            </View>

            {/* Recent Logs */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Recent Logs:</Text>
              <ScrollView style={styles.logsContainer}>
                {logs.map((log, index) => (
                  <Text key={index} style={styles.logText}>
                    {log}
                  </Text>
                ))}
              </ScrollView>
            </View>

            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setVisible(false)}
            >
              <Text style={styles.closeButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  debugButton: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    backgroundColor: '#000',
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 999,
    opacity: 0.8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 5,
  },
  debugButtonText: {
    color: '#fff',
    fontSize: 24,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    width: '90%',
    maxHeight: height * 0.8,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
    color: '#c45114',
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  stateRow: {
    flexDirection: 'row',
    marginBottom: 8,
    padding: 5,
    backgroundColor: '#f5f5f5',
    borderRadius: 5,
  },
  label: {
    fontWeight: 'bold',
    width: 100,
    fontSize: 12,
  },
  value: {
    flex: 1,
    fontSize: 12,
    fontFamily: 'monospace',
  },
  success: {
    color: 'green',
    fontWeight: 'bold',
  },
  warning: {
    color: 'orange',
    fontWeight: 'bold',
  },
  error: {
    color: 'red',
    fontWeight: 'bold',
  },
  logsContainer: {
    maxHeight: 200,
    backgroundColor: '#f5f5f5',
    padding: 10,
    borderRadius: 5,
  },
  logText: {
    fontSize: 10,
    fontFamily: 'monospace',
    marginBottom: 2,
    color: '#333',
  },
  closeButton: {
    backgroundColor: '#c45114',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  closeButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});

export default DebugPanel;