import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { getInitials } from "@/src/backend/services/profileService";
import { COLORS } from "@/src/frontend/theme";

interface ProfileAvatarProps {
  name: string;
  color: string;
  size?: number;
}

export function ProfileAvatar({ name, color, size = 72 }: ProfileAvatarProps) {
  const initials = getInitials(name);
  const fontSize = Math.round(size * 0.36);

  return (
    <View
      style={[
        styles.container,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: color,
        },
      ]}
    >
      <Text style={[styles.initials, { fontSize }]}>{initials}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 3,
    borderColor: "rgba(255, 255, 255, 0.85)",
  },
  initials: {
    color: COLORS.textOnPrimary,
    fontWeight: "800",
    letterSpacing: 0.5,
  },
});
