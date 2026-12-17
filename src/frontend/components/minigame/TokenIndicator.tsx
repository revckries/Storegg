import React from "react";
import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";
import { COLORS, RADIUS, SHADOWS, SPACING } from "@/src/frontend/theme";

interface TokenIndicatorProps {
  tokensLeft: number;
  maxTokens: number;
}

export function TokenIndicator({ tokensLeft, maxTokens }: TokenIndicatorProps) {
  const pips = Array.from({ length: maxTokens }, (_, index) => index < tokensLeft);

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <Text style={styles.label}>Egg Tokens</Text>
        <Text style={styles.countText}>
          {tokensLeft} / {maxTokens} left
        </Text>
      </View>

      <View style={styles.pipsRow}>
        {pips.map((active, index) => (
          <View
            key={index}
            style={[styles.pip, active ? styles.pipActive : styles.pipSpent]}
          >
            <Ionicons
              name={active ? "egg" : "egg-outline"}
              size={18}
              color={active ? COLORS.accentDark : COLORS.textMuted}
            />
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "100%",
    maxWidth: 420,
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    ...SHADOWS.sm,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: SPACING.sm,
  },
  label: {
    fontSize: 13,
    fontWeight: "700",
    color: COLORS.textSecondary,
    textTransform: "uppercase",
    letterSpacing: 0.4,
  },
  countText: {
    fontSize: 14,
    fontWeight: "700",
    color: COLORS.primary,
  },
  pipsRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: SPACING.sm,
  },
  pip: {
    flex: 1,
    height: 36,
    borderRadius: RADIUS.md,
    alignItems: "center",
    justifyContent: "center",
  },
  pipActive: {
    backgroundColor: COLORS.accentSoft,
    borderWidth: 1,
    borderColor: "rgba(245, 158, 11, 0.45)",
  },
  pipSpent: {
    backgroundColor: COLORS.surfaceMuted,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
});
