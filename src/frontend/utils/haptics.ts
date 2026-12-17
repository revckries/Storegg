import * as Haptics from "expo-haptics";
import { Platform } from "react-native";

export type HapticFeedbackType = "light" | "medium" | "success" | "warning" | "error";

export async function triggerHaptic(type: HapticFeedbackType): Promise<void> {
  if (Platform.OS === "web") {
    return;
  }

  try {
    switch (type) {
      case "light":
        await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        break;
      case "medium":
        await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        break;
      case "success":
        await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        break;
      case "warning":
        await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
        break;
      case "error":
        await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
        break;
    }
  } catch {
    // Ignore haptic errors on unsupported hardware.
  }
}
