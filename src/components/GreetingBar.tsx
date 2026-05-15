/**
 * GreetingBar Component — Zone ①
 * Displays hamburger menu, user greeting, connection title, and Home navigation link.
 */

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors, Spacing, Typography } from '../theme';

interface GreetingBarProps {
  userName: string;
  connectionTitle: string;
  onHomePress: () => void;
  onMenuPress?: () => void;
}

export const GreetingBar: React.FC<GreetingBarProps> = ({
  userName,
  connectionTitle,
  onHomePress,
  onMenuPress,
}) => {
  return (
    <View style={styles.container}>
      {/* Left side: avatar + greeting */}
      <View style={styles.left}>
        <TouchableOpacity
          style={styles.avatar}
          onPress={onMenuPress}
          activeOpacity={0.7}
          accessibilityLabel="Open menu"
        >
          <MaterialIcons name="menu" size={18} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.greetingText}>
          Hi, <Text style={styles.greetingBold}>{userName}</Text>
        </Text>
      </View>

      {/* Right side: connection title + Home link */}
      <View style={styles.right}>
        <Text style={styles.connectionTitle} numberOfLines={2}>
          {connectionTitle}
        </Text>
        <TouchableOpacity
          style={styles.homeLink}
          onPress={onHomePress}
          activeOpacity={0.7}
          accessibilityLabel="Navigate to Home"
        >
          <Text style={styles.homeLinkText}>Home</Text>
          <MaterialIcons
            name="arrow-forward-ios"
            size={12}
            color={Colors.primary}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    gap: Spacing.md,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    flexShrink: 0,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  greetingText: {
    fontSize: 15,
    color: Colors.textPrimary,
    fontFamily: Typography.fontFamily,
  },
  greetingBold: {
    fontFamily: Typography.fontFamilySemiBold,
  },
  right: {
    flexDirection: 'column',
    alignItems: 'flex-end',
    gap: 2,
    flexShrink: 1,
  },
  connectionTitle: {
    fontSize: 12,
    fontFamily: Typography.fontFamilySemiBold,
    color: Colors.textPrimary,
    textAlign: 'right',
    lineHeight: 16,
  },
  homeLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    paddingVertical: 2,
  },
  homeLinkText: {
    fontSize: 13,
    fontFamily: Typography.fontFamilyMedium,
    color: Colors.primary,
  },
});
