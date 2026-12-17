import React from "react";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { COLORS, RADIUS, SPACING } from "@/src/frontend/theme";
import { useResponsive } from "@/src/frontend/utils/responsive";

interface AppHeaderProps {
  title: string;
  subtitle?: string;
  showBack?: boolean;
  onBack?: () => void;
  rightElement?: React.ReactNode;
  children?: React.ReactNode;
}

export function AppHeader({
  title,
  subtitle,
  showBack = false,
  onBack,
  rightElement,
  children,
}: AppHeaderProps) {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { contentMaxWidth, horizontalPadding, scaleFont } = useResponsive();

  const handleBack = () => {
    if (onBack) {
      onBack();
      return;
    }
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/");
    }
  };

  return (
    <View style={[styles.wrapper, { paddingTop: Math.max(insets.top, 12) + 4 }]}>
      <View
        style={[
          styles.inner,
          {
            maxWidth: contentMaxWidth,
            paddingHorizontal: horizontalPadding,
          },
        ]}
      >
        <View style={styles.topRow}>
          {showBack ? (
            <View style={styles.leftSlot}>
              <TouchableOpacity
                onPress={handleBack}
                style={styles.backButton}
                accessibilityRole="button"
                accessibilityLabel="Go back"
                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
              >
                <Ionicons name="arrow-back" size={22} color={COLORS.textOnPrimary} />
              </TouchableOpacity>
            </View>
          ) : null}

          <View
            style={[
              styles.centerSlot,
              !showBack && styles.centerSlotLeftAligned,
            ]}
          >
            <Text
              numberOfLines={1}
              style={[styles.title, { fontSize: scaleFont(19) }]}
            >
              {title}
            </Text>
            {subtitle ? (
              <Text
                numberOfLines={1}
                style={[styles.subtitle, { fontSize: scaleFont(12) }]}
              >
                {subtitle}
              </Text>
            ) : null}
          </View>

          <View style={styles.rightSlot}>{rightElement}</View>
        </View>

        {children ? <View style={styles.extraRow}>{children}</View> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: "100%",
    backgroundColor: COLORS.primary,
    paddingBottom: SPACING.md,
    borderBottomLeftRadius: RADIUS.lg,
    borderBottomRightRadius: RADIUS.lg,
    alignItems: "center",
  },
  inner: {
    width: "100%",
  },
  topRow: {
    minHeight: 44,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  leftSlot: {
    minWidth: 44,
    alignItems: "flex-start",
    justifyContent: "center",
  },
  centerSlot: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: SPACING.sm,
  },
  centerSlotLeftAligned: {
    alignItems: "flex-start",
    paddingLeft: 0,
    paddingRight: SPACING.sm,
  },
  rightSlot: {
    minWidth: 44,
    alignItems: "flex-end",
    justifyContent: "center",
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: RADIUS.full,
    backgroundColor: "rgba(255, 255, 255, 0.14)",
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    color: COLORS.textOnPrimary,
    fontWeight: "700",
    letterSpacing: 0.2,
  },
  subtitle: {
    color: "rgba(255, 255, 255, 0.78)",
    marginTop: 1,
  },
  extraRow: {
    marginTop: SPACING.md,
  },
});
