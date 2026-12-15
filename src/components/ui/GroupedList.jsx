import React, { Children, Fragment, isValidElement, memo } from 'react';
import { StyleSheet, View } from 'react-native';
import { BORDER_WIDTH, COLORS, RADIUS, SPACING } from '../../constants/theme';

/**
 * Rounded group of rows (iOS inset grouped list). Hairline
 * separators are added between rows automatically.
 *
 * @param {string}  backgroundColor - group background (default field grey)
 * @param {boolean} separators      - show hairlines between rows
 * @param {number}  separatorInset  - left inset of the hairline
 */
const GroupedList = ({
  children,
  backgroundColor = COLORS.fieldBackground,
  separators = true,
  separatorInset = SPACING.s16,
  style,
}) => {
  const rows = Children.toArray(children).filter(isValidElement);

  return (
    <View style={[styles.group, { backgroundColor }, style]}>
      {rows.map((row, index) => (
        <Fragment key={row.key ?? index}>
          {separators && index > 0 ? (
            <View style={[styles.separator, { backgroundColor, paddingLeft: separatorInset }]}>
              <View style={styles.hairline} />
            </View>
          ) : null}
          {row}
        </Fragment>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  group: {
    borderRadius: RADIUS.xl,
    overflow: 'hidden',
  },
  hairline: {
    height: BORDER_WIDTH.hairline,
    backgroundColor: COLORS.separator,
  },
});

export default memo(GroupedList);
