/**
 * ConnectionDetails Component — Zone ②
 * Displays connection name, description, participant roles (Guest→Host),
 * and document locker information.
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors, Spacing, Typography } from '../theme';

interface ConnectionDetailsProps {
  connectionName: string;
  description: string;
  guestName: string;
  hostName: string;
  guestLocker: string;
  hostLocker: string;
}

export const ConnectionDetails: React.FC<ConnectionDetailsProps> = ({
  connectionName,
  description,
  guestName,
  hostName,
  guestLocker,
  hostLocker,
}) => {
  return (
    <View style={styles.container}>
      {/* Connection Name */}
      <View style={styles.detailRow}>
        <Text style={styles.detailLabel}>Connection Name: </Text>
        <Text style={styles.detailValue}>{connectionName}</Text>
      </View>

      {/* Description */}
      <Text style={styles.description}>{description}</Text>

      {/* Participants Row: G : Meghna → H : Kaveri Hospital */}
      <View style={styles.participantsRow}>
        <View style={[styles.roleBadge, styles.roleBadgeGuest]}>
          <Text style={styles.roleBadgeText}>G</Text>
        </View>
        <Text style={styles.participantSep}>:</Text>
        <Text style={styles.participantName}>{guestName}</Text>
        <Text style={styles.arrowIcon}>→</Text>
        <View style={[styles.roleBadge, styles.roleBadgeHost]}>
          <Text style={styles.roleBadgeText}>H</Text>
        </View>
        <Text style={styles.participantSep}>:</Text>
        <Text style={styles.participantName}>{hostName}</Text>
      </View>

      {/* Locker Row */}
      <View style={styles.lockerRow}>
        <MaterialIcons name="group" size={18} color={Colors.textSecondary} />
        <Text style={styles.lockerSep}>:</Text>
        <Text style={styles.lockerName}>{guestLocker}</Text>
        <Text style={styles.arrowIcon}>→</Text>
        <MaterialIcons name="group" size={18} color={Colors.textSecondary} />
        <Text style={styles.lockerSep}>:</Text>
        <Text style={styles.lockerName}>{hostLocker}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: Spacing.lg,
  },
  detailRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: Spacing.xs,
    lineHeight: 22,
  },
  detailLabel: {
    fontSize: 14,
    fontFamily: Typography.fontFamily,
    color: Colors.textPrimary,
  },
  detailValue: {
    fontSize: 14,
    fontFamily: Typography.fontFamily,
    color: Colors.textPrimary,
  },
  description: {
    fontSize: 14,
    fontFamily: Typography.fontFamily,
    color: Colors.textSecondary,
    lineHeight: 21,
    marginBottom: 10,
  },
  participantsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 6,
    flexWrap: 'wrap',
  },
  roleBadge: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    backgroundColor: 'transparent',
  },
  roleBadgeGuest: {
    borderColor: Colors.textPrimary,
  },
  roleBadgeHost: {
    borderColor: Colors.textPrimary,
  },
  roleBadgeText: {
    fontSize: 12,
    fontFamily: Typography.fontFamilyBold,
    color: Colors.textPrimary,
  },
  participantSep: {
    fontSize: 14,
    color: Colors.textPrimary,
    marginLeft: -2,
  },
  participantName: {
    fontSize: 14,
    fontFamily: Typography.fontFamily,
    color: Colors.textPrimary,
  },
  arrowIcon: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginHorizontal: 4,
  },
  lockerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    flexWrap: 'wrap',
  },
  lockerSep: {
    fontSize: 14,
    color: Colors.textPrimary,
    marginLeft: -2,
  },
  lockerName: {
    fontSize: 14,
    fontFamily: Typography.fontFamily,
    color: Colors.textPrimary,
  },
});
