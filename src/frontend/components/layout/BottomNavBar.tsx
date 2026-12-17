import React from "react";
import { Ionicons } from "@expo/vector-icons";
import { usePathname, useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useStore } from "@/src/frontend/context/StoreContext";
import { COLORS, RADIUS, SHADOWS, SPACING } from "@/src/frontend/theme";
import { useResponsive } from "@/src/frontend/utils/responsive";

interface NavTabItem {
  route: "/" | "/minigame" | "/my-products" | "/profile";
  label: string;
  compactLabel?: string;
  activeIcon: keyof typeof Ionicons.glyphMap;
  inactiveIcon: keyof typeof Ionicons.glyphMap;
}

const NAV_TABS: readonly NavTabItem[] = [
  {
    route: "/",
    label: "Home",
    activeIcon: "home",
    inactiveIcon: "home-outline",
  },
  {
    route: "/minigame",
    label: "Minigame",
    activeIcon: "egg",
    inactiveIcon: "egg-outline",
  },
  {
    route: "/my-products",
    label: "My Products",
    compactLabel: "Products",
    activeIcon: "bag",
    inactiveIcon: "bag-outline",
  },
  {
    route: "/profile",
    label: "Profile",
    activeIcon: "person",
    inactiveIcon: "person-outline",
  },
];

export function BottomNavBar() {
  const pathname = usePathname();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { isSmallPhone } = useResponsive();
  const { purchasedProducts } = useStore();

  if (pathname.startsWith("/detail")) {
    return null;
  }

  return (
    <View
      style={[
        styles.wrapper,
        { paddingBottom: Math.max(insets.bottom, SPACING.sm) },
      ]}
    >
      <View style={styles.inner}>
        {NAV_TABS.map((tab) => {
          const isActive =
            tab.route === "/"
              ? pathname === "/" || pathname === ""
              : pathname.startsWith(tab.route);

          const badgeCount =
            tab.route === "/my-products" ? purchasedProducts.length : 0;

          const displayLabel =
            isSmallPhone && tab.compactLabel ? tab.compactLabel : tab.label;

          return (
            <TouchableOpacity
              key={tab.route}
              onPress={() => {
                if (!isActive) {
                  router.navigate(tab.route);
                }
              }}
              activeOpacity={0.75}
              accessibilityRole="tab"
              accessibilityState={{ selected: isActive }}
              style={[styles.tabButton, isActive && styles.tabButtonActive]}
            >
              <View style={styles.iconWrapper}>
                <Ionicons
                  name={isActive ? tab.activeIcon : tab.inactiveIcon}
                  size={22}
                  color={isActive ? COLORS.primary : COLORS.textMuted}
                />
                {badgeCount > 0 ? (
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>
                      {badgeCount > 99 ? "99+" : badgeCount}
                    </Text>
                  </View>
                ) : null}
              </View>
              <Text
                numberOfLines={1}
                style={[
                  styles.label,
                  { fontSize: isSmallPhone ? 10 : 11 },
                  isActive && styles.labelActive,
                ]}
              >
                {displayLabel}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: "100%",
    backgroundColor: COLORS.surface,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: SPACING.xs,
    alignItems: "center",
    ...SHADOWS.md,
  },
  inner: {
    width: "100%",
    maxWidth: 640,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    paddingHorizontal: SPACING.sm,
  },
  tabButton: {
    flex: 1,
    minHeight: 54,
    borderRadius: RADIUS.md,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 6,
    paddingHorizontal: 2,
  },
  tabButtonActive: {
    backgroundColor: COLORS.primarySoft,
  },
  iconWrapper: {
    position: "relative",
    alignItems: "center",
    justifyContent: "center",
  },
  badge: {
    position: "absolute",
    top: -4,
    right: -12,
    minWidth: 18,
    height: 18,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.accent,
    paddingHorizontal: 4,
    alignItems: "center",
    justifyContent: "center",
  },
  badgeText: {
    color: COLORS.textPrimary,
    fontSize: 10,
    fontWeight: "800",
  },
  label: {
    marginTop: 3,
    fontWeight: "600",
    color: COLORS.textMuted,
  },
  labelActive: {
    color: COLORS.primary,
    fontWeight: "700",
  },
});
