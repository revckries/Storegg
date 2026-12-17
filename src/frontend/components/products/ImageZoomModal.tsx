import React from "react";
import { Ionicons } from "@expo/vector-icons";
import { Image, Modal, Pressable, StyleSheet, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { APP_ASSETS } from "@/src/constants/assets";
import { COLORS, RADIUS, SPACING } from "@/src/frontend/theme";

interface ImageZoomModalProps {
  visible: boolean;
  imageUri?: string;
  onClose: () => void;
}

export function ImageZoomModal({ visible, imageUri, onClose }: ImageZoomModalProps) {
  const insets = useSafeAreaInsets();
  const source = imageUri ? { uri: imageUri } : APP_ASSETS.placeholder;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <Pressable style={styles.overlay} onPress={onClose}>
        <TouchableOpacity
          onPress={onClose}
          accessibilityRole="button"
          accessibilityLabel="Close image preview"
          style={[styles.closeButton, { top: Math.max(insets.top, 16) + 8 }]}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Ionicons name="close" size={26} color={COLORS.textOnPrimary} />
        </TouchableOpacity>

        <View style={styles.imageContainer}>
          <Image source={source} style={styles.image} resizeMode="contain" />
        </View>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(15, 23, 42, 0.92)",
    justifyContent: "center",
    alignItems: "center",
    padding: SPACING.xl,
  },
  closeButton: {
    position: "absolute",
    right: SPACING.xl,
    zIndex: 10,
    width: 44,
    height: 44,
    borderRadius: RADIUS.full,
    backgroundColor: "rgba(255, 255, 255, 0.16)",
    alignItems: "center",
    justifyContent: "center",
  },
  imageContainer: {
    width: "100%",
    maxWidth: 640,
    height: "75%",
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.xl,
    padding: SPACING.lg,
    alignItems: "center",
    justifyContent: "center",
  },
  image: {
    width: "100%",
    height: "100%",
  },
});
