import React from "react";
import { Ionicons } from "@expo/vector-icons";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { COLORS, RADIUS, SHADOWS, SPACING } from "@/src/frontend/theme";
import { AppButton, type ButtonVariant } from "./AppButton";

export interface ConfirmModalProps {
  visible: boolean;
  title: string;
  message: string;
  tone?: "info" | "success" | "warning" | "danger";
  confirmLabel?: string;
  confirmVariant?: ButtonVariant;
  cancelLabel?: string;
  onConfirm: () => void;
  onCancel?: () => void;
}

const TONE_MAP: Record<
  NonNullable<ConfirmModalProps["tone"]>,
  { icon: keyof typeof Ionicons.glyphMap; color: string; bg: string }
> = {
  info: { icon: "information-circle", color: COLORS.primary, bg: COLORS.primarySoft },
  success: { icon: "checkmark-circle", color: COLORS.success, bg: COLORS.successSoft },
  warning: { icon: "warning", color: COLORS.accentDark, bg: COLORS.accentSoft },
  danger: { icon: "alert-circle", color: COLORS.danger, bg: COLORS.dangerSoft },
};

export function ConfirmModal({
  visible,
  title,
  message,
  tone = "info",
  confirmLabel = "OK",
  confirmVariant = "primary",
  cancelLabel,
  onConfirm,
  onCancel,
}: ConfirmModalProps) {
  const toneSpec = TONE_MAP[tone];
  const handleDismiss = onCancel ?? onConfirm;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={handleDismiss}
    >
      <Pressable style={styles.overlay} onPress={handleDismiss}>
        <Pressable style={styles.card} onPress={() => {}}>
          <View style={[styles.iconBadge, { backgroundColor: toneSpec.bg }]}>
            <Ionicons name={toneSpec.icon} size={30} color={toneSpec.color} />
          </View>

          <Text style={styles.title}>{title}</Text>
          <Text style={styles.message}>{message}</Text>

          <View style={styles.actions}>
            {cancelLabel && onCancel ? (
              <AppButton
                label={cancelLabel}
                variant="outline"
                onPress={onCancel}
                style={styles.actionButton}
              />
            ) : null}
            <AppButton
              label={confirmLabel}
              variant={confirmVariant}
              onPress={onConfirm}
              style={styles.actionButton}
            />
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: COLORS.overlay,
    justifyContent: "center",
    alignItems: "center",
    padding: SPACING.xl,
  },
  card: {
    width: "100%",
    maxWidth: 420,
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.xl,
    padding: SPACING.xxl,
    alignItems: "center",
    ...SHADOWS.lg,
  },
  iconBadge: {
    width: 58,
    height: 58,
    borderRadius: RADIUS.full,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: SPACING.md,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    color: COLORS.textPrimary,
    textAlign: "center",
  },
  message: {
    marginTop: SPACING.sm,
    fontSize: 14,
    lineHeight: 21,
    color: COLORS.textSecondary,
    textAlign: "center",
  },
  actions: {
    marginTop: SPACING.xl,
    width: "100%",
    flexDirection: "row",
    gap: SPACING.md,
  },
  actionButton: {
    flex: 1,
  },
});
