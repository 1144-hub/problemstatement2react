/**
 * ObligationTabs Component — Zone ③ + ④
 * Custom tab bar switching between Guest and Host obligations
 * with animated fade-in transitions.
 */

import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  AccessibilityInfo,
} from 'react-native';
import { Colors, Spacing, Typography } from '../theme';

interface ObligationItem {
  text: string;
}

interface ObligationSection {
  title: string;
  items: ObligationItem[];
  emptyMessage?: string;
}

interface ObligationTabData {
  label: string;
  obligations: ObligationSection;
  forbidden: ObligationSection;
}

interface ObligationTabsProps {
  guestTab: ObligationTabData;
  hostTab: ObligationTabData;
  onTabChange?: (tab: 'guest' | 'host') => void;
}

export const ObligationTabs: React.FC<ObligationTabsProps> = ({
  guestTab,
  hostTab,
  onTabChange,
}) => {
  const [activeTab, setActiveTab] = useState<'guest' | 'host'>('guest');
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const slideAnim = useRef(new Animated.Value(0)).current;

  const switchTab = (tab: 'guest' | 'host') => {
    if (tab === activeTab) return;

    // Animate out
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 80,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 4,
        duration: 80,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setActiveTab(tab);
      onTabChange?.(tab);

      // Animate in
      slideAnim.setValue(4);
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 150,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 150,
          useNativeDriver: true,
        }),
      ]).start();
    });
  };

  const currentTab = activeTab === 'guest' ? guestTab : hostTab;

  const renderObligationList = (section: ObligationSection) => (
    <View style={styles.sectionContainer}>
      <Text
        style={[
          styles.sectionTitle,
          section === currentTab.forbidden && styles.forbiddenTitle,
        ]}
      >
        {section.title}
      </Text>
      {section.items.length > 0 ? (
        section.items.map((item, index) => (
          <View style={styles.obligationItem} key={index}>
            <Text style={styles.bullet}>•</Text>
            <Text style={styles.obligationText}>{item.text}</Text>
          </View>
        ))
      ) : (
        <View style={styles.obligationItem}>
          <Text style={styles.bullet}>•</Text>
          <Text style={styles.emptyText}>
            {section.emptyMessage || 'No items available.'}
          </Text>
        </View>
      )}
    </View>
  );

  return (
    <View style={styles.panel}>
      {/* Tab Bar */}
      <View style={styles.tabBar} accessibilityRole="tablist">
        <TouchableOpacity
          style={[styles.tab, styles.tabLeft, activeTab === 'guest' && styles.tabActive]}
          onPress={() => switchTab('guest')}
          activeOpacity={0.7}
          accessibilityRole="tab"
          accessibilityState={{ selected: activeTab === 'guest' }}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === 'guest' && styles.tabTextActive,
            ]}
          >
            {guestTab.label}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, activeTab === 'host' && styles.tabActive]}
          onPress={() => switchTab('host')}
          activeOpacity={0.7}
          accessibilityRole="tab"
          accessibilityState={{ selected: activeTab === 'host' }}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === 'host' && styles.tabTextActive,
            ]}
          >
            {hostTab.label}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Tab Content */}
      <Animated.View
        style={[
          styles.content,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          },
        ]}
      >
        {renderObligationList(currentTab.obligations)}
        {renderObligationList(currentTab.forbidden)}
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  panel: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 4,
    backgroundColor: Colors.surface,
    overflow: 'hidden',
  },
  tabBar: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    backgroundColor: Colors.surface,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabLeft: {
    borderRightWidth: 1,
    borderRightColor: Colors.border,
  },
  tabActive: {
    borderBottomColor: Colors.textPrimary,
  },
  tabText: {
    fontSize: 13,
    fontFamily: Typography.fontFamily,
    color: Colors.textSecondary,
    lineHeight: 17,
  },
  tabTextActive: {
    fontFamily: Typography.fontFamilySemiBold,
    color: Colors.textPrimary,
  },
  content: {
    padding: 20,
    paddingHorizontal: 16,
  },
  sectionContainer: {
    marginBottom: 0,
  },
  sectionTitle: {
    fontSize: 15,
    fontFamily: Typography.fontFamilyBold,
    color: Colors.textPrimary,
    marginBottom: 10,
  },
  forbiddenTitle: {
    marginTop: 20,
  },
  obligationItem: {
    flexDirection: 'row',
    paddingVertical: 3,
    paddingLeft: 4,
    gap: 8,
  },
  bullet: {
    fontSize: 16,
    color: Colors.textBody,
    lineHeight: 22,
  },
  obligationText: {
    fontSize: 14,
    fontFamily: Typography.fontFamily,
    color: Colors.textBody,
    lineHeight: 22,
    flex: 1,
  },
  emptyText: {
    fontSize: 14,
    fontFamily: Typography.fontFamily,
    color: Colors.textSecondary,
    lineHeight: 22,
    flex: 1,
  },
});
