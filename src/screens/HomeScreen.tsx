import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import Toast from 'react-native-toast-message';
import { GreetingBar } from '../components/GreetingBar';
import { ConnectionDetails } from '../components/ConnectionDetails';
import { ObligationTabs } from '../components/ObligationTabs';
import { Colors, Spacing } from '../theme';

// Mock Data
const connectionData = {
  connectionName: 'Patient Health Records Connection-Meghna:Kaveri Hospital',
  description: 'Connection through which Patients can avail their Health Records',
  guestName: 'Meghna',
  hostName: 'Kaveri Hospital',
  guestLocker: 'Meghna Health Document Locker',
  hostLocker: 'Health Records Locker',
};

const guestTabContent = {
  label: 'Your Obligations',
  obligations: {
    title: 'Your Obligation',
    items: [
      { text: 'Guest shall share ID Proof - KYC Verification of the Patient' },
      { text: 'Guest shall share Insurance Policy Document - To verify that patient has an insurance plan' },
    ],
  },
  forbidden: {
    title: 'Your Forbidden Terms',
    items: [],
    emptyMessage: 'No forbidden terms available.',
  },
};

const hostTabContent = {
  label: "Kaveri Hospital's Obligations",
  obligations: {
    title: 'Host Obligations',
    items: [
      { text: "Host will confer Treatment Details Document - Provides the patient's treatment details for authorized medical use" },
    ],
  },
  forbidden: {
    title: 'Host Forbidden Terms',
    items: [],
    emptyMessage: 'No forbidden terms available.',
  },
};

export const HomeScreen = () => {
  const handleHomePress = () => {
    Toast.show({
      type: 'success',
      text1: 'Navigating to Home screen...',
      position: 'bottom',
    });
  };

  const handleTabChange = (tab: 'guest' | 'host') => {
    Toast.show({
      type: 'success',
      text1: tab === 'guest' ? 'Viewing Your Obligations' : "Viewing Kaveri Hospital's Obligations",
      position: 'bottom',
    });
  };

  return (
    <View style={styles.container}>
      <GreetingBar
        userName="Meghna"
        connectionTitle="Patient Health Records Connection-Meghna:Kaveri Hospital"
        onHomePress={handleHomePress}
      />
      
      <ScrollView 
        style={styles.contentArea} 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <ConnectionDetails {...connectionData} />
        
        <ObligationTabs
          guestTab={guestTabContent}
          hostTab={hostTabContent}
          onTabChange={handleTabChange}
        />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bg,
  },
  contentArea: {
    flex: 1,
  },
  scrollContent: {
    padding: Spacing.lg,
  },
});
