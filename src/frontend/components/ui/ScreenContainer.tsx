import React from "react";
import { StyleSheet, View, type ViewStyle } from "react-native";
import { COLORS } from "@/src/frontend/theme";
import { useResponsive } from "@/src/frontend/utils/responsive";

interface ScreenContainerProps {
  children: React.ReactNode;
  style?: ViewStyle;
  innerStyle?: ViewStyle;
  padded?: boolean;
}

export function ScreenContainer({
  children,
  style,
  innerStyle,
  padded = false,
}: ScreenContainerProps) {
  const { contentMaxWidth, horizontalPadding } = useResponsive();

  return (
    <View style={[styles.outer, style]}>
      <View
        style={[
          styles.inner,
          {
            maxWidth: contentMaxWidth,
            paddingHorizontal: padded ? horizontalPadding : 0,
          },
          innerStyle,
        ]}
      >
        {children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  outer: {
    flex: 1,
    width: "100%",
    backgroundColor: COLORS.background,
    alignItems: "center",
  },
  inner: {
    flex: 1,
    width: "100%",
  },
});
