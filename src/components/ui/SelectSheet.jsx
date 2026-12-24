import React, { memo } from 'react';
import { Pressable, ScrollView, StyleSheet } from 'react-native';
import AppText from './AppText';
import BottomSheet from './BottomSheet';
import GroupedList from './GroupedList';
import IconBox from './IconBox';
import { COLORS, ICON_SIZES, SIZES, SPACING } from '../../constants/theme';
import { RegisterCheckSelectedIcon } from '../../assets/icons';

const OptionRow = memo(({ option, selected, onPress }) => (
  <Pressable
    onPress={() => onPress(option)}
    accessibilityRole="button"
    accessibilityState={{ selected }}
    style={({ pressed }) => [styles.option, pressed && styles.optionPressed]}
  >
    <AppText
      variant="body"
      color={selected ? COLORS.primary : COLORS.textPrimary}
      style={styles.optionText}
    >
      {option}
    </AppText>
    {selected ? (
      <IconBox Icon={RegisterCheckSelectedIcon} size={ICON_SIZES.xs} />
    ) : null}
  </Pressable>
));

const SelectSheet = ({
  visible,
  title,
  options = [],
  value,
  onSelect,
  onClose,
}) => (
  <BottomSheet visible={visible} onClose={onClose}>
    {close => (
      <>
        <AppText
          variant="headline"
          style={styles.title}
          accessibilityRole="header"
        >
          {title}
        </AppText>
        <ScrollView showsVerticalScrollIndicator={false} bounces={false}>
          <GroupedList backgroundColor={COLORS.white}>
            {options.map(option => (
              <OptionRow
                key={option}
                option={option}
                selected={option === value}
                onPress={selected => {
                  onSelect?.(selected);
                  close();
                }}
              />
            ))}
          </GroupedList>
        </ScrollView>
      </>
    )}
  </BottomSheet>
);

const styles = StyleSheet.create({
  title: {
    height: SIZES.navBarHeight,
    textAlign: 'center',
    textAlignVertical: 'center',
    lineHeight: SIZES.navBarHeight,
  },
  option: {
    height: SIZES.optionRowHeight,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xl,
    paddingHorizontal: SPACING.s16,
    backgroundColor: COLORS.white,
  },
  optionPressed: {
    backgroundColor: COLORS.fieldBackground,
  },
  optionText: {
    flex: 1,
  },
});

export default memo(SelectSheet);
