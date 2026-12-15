import React, { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import AppText from '../ui/AppText';
import IconBox from '../ui/IconBox';
import { BORDER_WIDTH, COLORS, ICON_SIZES, SIZES, SPACING } from '../../constants/theme';

/**
 * Bottom tab bar (Figma "Tab Bar").
 *
 * @param {Array}    tabs      - [{ key, label, Icon, ActiveIcon }]
 * @param {string}   activeKey
 * @param {Function} onSelect  - called with the tapped tab key
 */
const TabBar = ({ tabs, activeKey, onSelect }) => {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[styles.bar, { paddingBottom: Math.max(insets.bottom, SIZES.minBottomInset) }]}
      accessibilityRole="tablist"
    >
      {tabs.map(tab => {
        const active = tab.key === activeKey;
        return (
          <Pressable
            key={tab.key}
            onPress={() => onSelect(tab.key)}
            accessibilityRole="tab"
            accessibilityLabel={tab.label}
            accessibilityState={{ selected: active }}
            style={styles.tab}
          >
            <IconBox Icon={active ? tab.ActiveIcon : tab.Icon} size={ICON_SIZES.xxl} />
            <AppText variant="tabLabel" color={active ? COLORS.primary : COLORS.textTertiary}>
              {tab.label}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    paddingTop: SPACING.md,
    paddingHorizontal: SPACING.md,
    borderTopWidth: BORDER_WIDTH.hairline,
    borderTopColor: COLORS.border,
    backgroundColor: COLORS.tabBar,
  },
  tab: {
    flex: 1,
    minHeight: SIZES.tabBarHeight - SPACING.md,
    alignItems: 'center',
    gap: SPACING.xs,
  },
});

export default memo(TabBar);
