import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, Text } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import Toast, { BaseToast, ErrorToast } from 'react-native-toast-message';
import { 
  useFonts,
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
  Inter_800ExtraBold,
} from '@expo-google-fonts/inter';
import { MaterialIcons } from '@expo/vector-icons';

import { AppNavigator } from './src/navigation/AppNavigator';
import { Colors, Typography } from './src/theme';

// Custom Toast config matching the dark theme of the original demo
const toastConfig = {
  success: (props: any) => (
    <View style={styles.toastContainer}>
      <MaterialIcons name="check-circle" size={20} color={Colors.success} style={styles.toastIcon} />
      <Text style={styles.toastText}>{props.text1}</Text>
    </View>
  ),
};

export default function App() {
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
    Inter_800ExtraBold,
  });

  if (!fontsLoaded) {
    return null; // Return empty view or a splash screen while fonts are loading
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container} edges={['top']}>
        <StatusBar style="auto" />
        <AppNavigator />
        <Toast config={toastConfig} />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.surface,
  },
  toastContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.toastBg,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 12,
    gap: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 32,
    elevation: 10,
    marginBottom: 40,
  },
  toastIcon: {
    marginRight: 4,
  },
  toastText: {
    color: Colors.toastText,
    fontSize: 14,
    fontFamily: Typography.fontFamilyMedium,
  },
});
