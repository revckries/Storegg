import React from "react";
import { Ionicons } from "@expo/vector-icons";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { COLORS, RADIUS, SPACING } from "@/src/frontend/theme";
import { AppButton, type ButtonVariant } from "./AppButton";

interface EmptyStateProps {
  mode?: "loading" | "error" | "empty";
  icon?: keyof typeof Ionicons.glyphMap;
  title: string;
  description?: string;
  actionLabel?: string;
  actionVariant?: ButtonVariant;
  onAction?: () => void;
}

export function EmptyState({
  mode = "empty",
  icon,
  title,
  description,
  actionLabel,
  actionVariant = "primary",
  onAction,
}: EmptyStateProps) {
  const resolvedIcon =
    icon ??
    (mode === "error"
      ? "alert-circle-outline"
      : "bag-outline");

  const iconBg =
    mode === "error" ? COLORS.dangerSoft : COLORS.primarySoft;
  const iconColor =
    mode === "error" ? COLORS.danger : COLORS.primary;

  return (
    <View style={styles.container}>
      {mode === "loading" ? (
        <View style={styles.spinnerWrapper}>
          <ActivityIndicator size="large" color={COLORS.primary} />
        </View>
      ) : (
        <View style={[styles.iconCircle, { backgroundColor: iconBg }]}>
          <Ionicons name={resolvedIcon} size={32} color={iconColor} />
        </View>
      )}

      <Text style={styles.title}>{title}</Text>
      {description ? <Text style={styles.description}>{description}</Text> : null}

      {actionLabel && onAction ? (
        <View style={styles.actionWrapper}>
          <AppButton
            label={actionLabel}
            variant={actionVariant}
            onPress={onAction}
            size="md"
          />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: SPACING.xxl,
    paddingVertical: SPACING.xxxl,
  },
  spinnerWrapper: {
    marginBottom: SPACING.lg,
  },
  iconCircle: {
    width: 68,
    height: 68,
    borderRadius: RADIUS.full,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: SPACING.lg,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    color: COLORS.textPrimary,
    textAlign: "center",
  },
  description: {
    marginTop: SPACING.sm,
    fontSize: 14,
    lineHeight: 20,
    color: COLORS.textSecondary,
    textAlign: "center",
    maxWidth: 340,
  },
  actionWrapper: {
    marginTop: SPACING.xl,
  },
});
