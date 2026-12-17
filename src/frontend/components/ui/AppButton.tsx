import React from "react";
import { Ionicons } from "@expo/vector-icons";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  type TextStyle,
  type ViewStyle,
} from "react-native";
import { COLORS, RADIUS, SPACING } from "@/src/frontend/theme";

export type ButtonVariant =
  | "primary"
  | "success"
  | "danger"
  | "secondary"
  | "outline"
  | "ghost";

export type ButtonSize = "sm" | "md" | "lg";

interface AppButtonProps {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: keyof typeof Ionicons.glyphMap;
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

const VARIANT_STYLES: Record<
  ButtonVariant,
  { container: ViewStyle; text: TextStyle; iconColor: string }
> = {
  primary: {
    container: { backgroundColor: COLORS.primary },
    text: { color: COLORS.textOnPrimary },
    iconColor: COLORS.textOnPrimary,
  },
  success: {
    container: { backgroundColor: COLORS.success },
    text: { color: COLORS.textOnPrimary },
    iconColor: COLORS.textOnPrimary,
  },
  danger: {
    container: { backgroundColor: COLORS.danger },
    text: { color: COLORS.textOnPrimary },
    iconColor: COLORS.textOnPrimary,
  },
  secondary: {
    container: { backgroundColor: COLORS.primarySoft },
    text: { color: COLORS.primary },
    iconColor: COLORS.primary,
  },
  outline: {
    container: {
      backgroundColor: COLORS.surface,
      borderWidth: 1.5,
      borderColor: COLORS.primary,
    },
    text: { color: COLORS.primary },
    iconColor: COLORS.primary,
  },
  ghost: {
    container: { backgroundColor: "transparent" },
    text: { color: COLORS.primary },
    iconColor: COLORS.primary,
  },
};

const SIZE_STYLES: Record<
  ButtonSize,
  { container: ViewStyle; text: TextStyle; iconSize: number }
> = {
  sm: {
    container: { minHeight: 40, paddingHorizontal: SPACING.md, paddingVertical: 8 },
    text: { fontSize: 13 },
    iconSize: 16,
  },
  md: {
    container: { minHeight: 46, paddingHorizontal: SPACING.lg, paddingVertical: 11 },
    text: { fontSize: 15 },
    iconSize: 18,
  },
  lg: {
    container: { minHeight: 52, paddingHorizontal: SPACING.xl, paddingVertical: 14 },
    text: { fontSize: 16 },
    iconSize: 20,
  },
};

export function AppButton({
  label,
  onPress,
  variant = "primary",
  size = "md",
  icon,
  disabled = false,
  loading = false,
  fullWidth = false,
  style,
  textStyle,
}: AppButtonProps) {
  const variantSpec = VARIANT_STYLES[variant];
  const sizeSpec = SIZE_STYLES[size];
  const isDisabled = disabled || loading;

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.8}
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      style={[
        styles.base,
        variantSpec.container,
        sizeSpec.container,
        fullWidth && styles.fullWidth,
        isDisabled && styles.disabled,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator size="small" color={variantSpec.iconColor} />
      ) : (
        <>
          {icon ? (
            <Ionicons
              name={icon}
              size={sizeSpec.iconSize}
              color={variantSpec.iconColor}
              style={styles.icon}
            />
          ) : null}
          <Text
            numberOfLines={1}
            style={[styles.text, variantSpec.text, sizeSpec.text, textStyle]}
          >
            {label}
          </Text>
        </>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: RADIUS.md,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  fullWidth: {
    width: "100%",
  },
  disabled: {
    opacity: 0.52,
  },
  icon: {
    marginRight: SPACING.sm,
  },
  text: {
    fontWeight: "700",
    letterSpacing: 0.2,
  },
});
