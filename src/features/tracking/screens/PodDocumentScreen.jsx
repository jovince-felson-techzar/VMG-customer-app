import React, { useCallback } from 'react';
import { Alert, Pressable, Share, StyleSheet, View } from 'react-native';
import ScreenLayout from '../../../components/layout/ScreenLayout';
import AppText from '../../../components/ui/AppText';
import IconBox from '../../../components/ui/IconBox';
import StatusChip from '../../../components/ui/StatusChip';
import { POD_DOCUMENT } from '../mockData';
import {
  AVATAR_SIZES,
  BORDER_WIDTH,
  COLORS,
  ICON_SIZES,
  OPACITY,
  RADIUS,
  SHADOWS,
  SIZES,
  SPACING,
} from '../../../constants/theme';
import { DownloadIcon, ShareIcon } from '../../../assets/icons';
import Signature from '../../../assets/images/signature.svg';

const ActionButton = ({ Icon, label, onPress }) => (
  <Pressable
    onPress={onPress}
    accessibilityRole="button"
    style={({ pressed }) => [styles.action, pressed && styles.pressed]}
  >
    <IconBox Icon={Icon} size={ICON_SIZES.xl} />
    <AppText variant="headline" color={COLORS.primary}>
      {label}
    </AppText>
  </Pressable>
);

const PodDocumentScreen = ({ navigation }) => {
  const share = useCallback(
    () =>
      Share.share({
        title: POD_DOCUMENT.fileName,
        message: POD_DOCUMENT.fileName,
      }),
    [],
  );
  // Dummy until the file API is connected.
  const download = useCallback(
    () =>
      Alert.alert(
        'Download PDF',
        `${POD_DOCUMENT.fileName} will be saved to your device.`,
      ),
    [],
  );

  return (
    <ScreenLayout
      backgroundColor={COLORS.fieldBackground}
      navBar={{
        title: 'Proof of delivery',
        backLabel: 'Trip',
        onBack: navigation.goBack,
        actionLabel: 'Share',
        onAction: share,
      }}
      contentStyle={styles.content}
    >
      <View style={styles.fileRow}>
        <View style={styles.flex}>
          <AppText variant="headline">{POD_DOCUMENT.fileName}</AppText>
          <AppText variant="footnote" color={COLORS.textSecondary}>
            {POD_DOCUMENT.received}
          </AppText>
        </View>
        <StatusChip label="To review" tone="orange" />
      </View>

      <View style={styles.page}>
        <View style={styles.pageTop}>
          <AppText variant="footnoteSemiBold" color={COLORS.primary}>
            VMG TRANSPORT
          </AppText>
          <AppText variant="caption2" color={COLORS.textSecondary}>
            {POD_DOCUMENT.number}
          </AppText>
        </View>
        <AppText variant="headline">PROOF OF DELIVERY</AppText>
        <View style={styles.separator} />
        {POD_DOCUMENT.rows.map(row => (
          <View key={row.label} style={styles.pageRow}>
            <AppText variant="caption1" color={COLORS.textSecondary}>
              {row.label}
            </AppText>
            <AppText variant="caption1Medium">{row.value}</AppText>
          </View>
        ))}
        <View style={styles.separator} />
        <View style={styles.signatures}>
          <View style={styles.signature}>
            <Signature
              width={SIZES.signature.width}
              height={SIZES.signature.height}
            />
            <AppText variant="caption2" color={COLORS.textSecondary}>
              {POD_DOCUMENT.receivedBy}
            </AppText>
          </View>
          <View style={styles.stamp}>
            <AppText variant="caption2SemiBold" color={COLORS.stamp}>
              RECEIVED
            </AppText>
          </View>
        </View>
      </View>

      <View style={styles.actions}>
        <ActionButton
          Icon={DownloadIcon}
          label="Download PDF"
          onPress={download}
        />
        <ActionButton Icon={ShareIcon} label="Share" onPress={share} />
      </View>

      <AppText
        variant="footnote"
        color={COLORS.textSecondary}
        style={styles.mailNote}
      >
        {POD_DOCUMENT.mailNote}
      </AppText>
    </ScreenLayout>
  );
};

const styles = StyleSheet.create({
  content: {
    gap: SPACING.s16,
    paddingTop: SPACING.md,
  },
  flex: {
    flex: 1,
    gap: SPACING.xxs,
  },
  fileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  page: {
    flexGrow: 1,
    gap: SPACING.lg,
    paddingTop: SPACING.s24,
    paddingBottom: SPACING.s20,
    paddingHorizontal: SPACING.s24,
    borderRadius: RADIUS.xs,
    backgroundColor: COLORS.white,
    boxShadow: SHADOWS.popover,
  },
  pageTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  separator: {
    height: BORDER_WIDTH.hairline,
    backgroundColor: COLORS.separator,
  },
  pageRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: SPACING.md,
  },
  signatures: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  signature: {
    gap: SPACING.xs,
  },
  stamp: {
    width: AVATAR_SIZES.stamp,
    height: AVATAR_SIZES.stamp,
    borderRadius: RADIUS.full,
    borderWidth: BORDER_WIDTH.thick,
    borderColor: COLORS.stamp,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.white,
  },
  actions: {
    flexDirection: 'row',
    gap: SPACING.xl,
  },
  action: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.md,
    paddingVertical: SPACING.s16,
    borderRadius: RADIUS.xl,
    backgroundColor: COLORS.white,
  },
  pressed: {
    opacity: OPACITY.pressed,
  },
  mailNote: {
    textAlign: 'center',
  },
});

export default PodDocumentScreen;
