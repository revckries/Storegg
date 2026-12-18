import React, { useEffect, useRef } from "react";
import { Animated, Easing, Image, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { APP_ASSETS } from "@/src/constants/assets";
import { COLORS, RADIUS, SPACING } from "@/src/frontend/theme";
import { useResponsive } from "@/src/frontend/utils/responsive";

interface AppSplashScreenProps {
  onFinish: () => void;
}

const PROGRESS_TRACK_WIDTH = 160;

export function AppSplashScreen({ onFinish }: AppSplashScreenProps) {
  const insets = useSafeAreaInsets();
  const { width, height, scaleFont } = useResponsive();

  const artworkSize = Math.round(
    Math.min(Math.max(Math.min(width, height) * 0.44, 170), 260)
  );
  const artworkRadius = Math.round(artworkSize * 0.24);
  const ambientOrbLarge = Math.round(Math.min(width, height) * 0.72);
  const ambientOrbSmall = Math.round(Math.min(width, height) * 0.52);

  const containerOpacity = useRef(new Animated.Value(1)).current;
  const heroScale = useRef(new Animated.Value(1)).current;

  const artworkScale = useRef(new Animated.Value(0.68)).current;
  const artworkOpacity = useRef(new Animated.Value(0)).current;
  const artworkFloatY = useRef(new Animated.Value(0)).current;

  const auraScale = useRef(new Animated.Value(0.85)).current;
  const auraOpacity = useRef(new Animated.Value(0.22)).current;
  const ambientPulse = useRef(new Animated.Value(0.95)).current;

  const titleOpacity = useRef(new Animated.Value(0)).current;
  const titleTranslateY = useRef(new Animated.Value(20)).current;
  const accentBarScaleX = useRef(new Animated.Value(0)).current;
  const subtitleOpacity = useRef(new Animated.Value(0)).current;
  const subtitleTranslateY = useRef(new Animated.Value(14)).current;

  const progressTranslateX = useRef(
    new Animated.Value(-PROGRESS_TRACK_WIDTH)
  ).current;

  useEffect(() => {
    let isCancelled = false;

    const entranceAnim = Animated.parallel([
      Animated.timing(artworkOpacity, {
        toValue: 1,
        duration: 420,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.spring(artworkScale, {
        toValue: 1,
        friction: 6,
        tension: 55,
        useNativeDriver: true,
      }),
      Animated.sequence([
        Animated.delay(160),
        Animated.parallel([
          Animated.timing(titleOpacity, {
            toValue: 1,
            duration: 380,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: true,
          }),
          Animated.timing(titleTranslateY, {
            toValue: 0,
            duration: 400,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: true,
          }),
          Animated.timing(accentBarScaleX, {
            toValue: 1,
            duration: 420,
            delay: 80,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: true,
          }),
        ]),
      ]),
      Animated.sequence([
        Animated.delay(300),
        Animated.parallel([
          Animated.timing(subtitleOpacity, {
            toValue: 1,
            duration: 380,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: true,
          }),
          Animated.timing(subtitleTranslateY, {
            toValue: 0,
            duration: 380,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: true,
          }),
        ]),
      ]),
      Animated.timing(progressTranslateX, {
        toValue: 0,
        duration: 1450,
        delay: 180,
        easing: Easing.inOut(Easing.cubic),
        useNativeDriver: true,
      }),
    ]);

    const floatLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(artworkFloatY, {
          toValue: -8,
          duration: 950,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(artworkFloatY, {
          toValue: 0,
          duration: 950,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ])
    );

    const auraLoop = Animated.loop(
      Animated.sequence([
        Animated.parallel([
          Animated.timing(auraScale, {
            toValue: 1.28,
            duration: 1300,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: true,
          }),
          Animated.timing(auraOpacity, {
            toValue: 0,
            duration: 1300,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: true,
          }),
        ]),
        Animated.parallel([
          Animated.timing(auraScale, {
            toValue: 0.85,
            duration: 0,
            useNativeDriver: true,
          }),
          Animated.timing(auraOpacity, {
            toValue: 0.22,
            duration: 0,
            useNativeDriver: true,
          }),
        ]),
      ])
    );

    const ambientLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(ambientPulse, {
          toValue: 1.08,
          duration: 1600,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(ambientPulse, {
          toValue: 0.95,
          duration: 1600,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ])
    );

    entranceAnim.start();
    floatLoop.start();
    auraLoop.start();
    ambientLoop.start();

    const exitTimer = setTimeout(() => {
      Animated.parallel([
        Animated.timing(heroScale, {
          toValue: 1.1,
          duration: 420,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(containerOpacity, {
          toValue: 0,
          duration: 420,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
      ]).start(({ finished }) => {
        if (finished && !isCancelled) {
          onFinish();
        }
      });
    }, 1850);

    return () => {
      isCancelled = true;
      clearTimeout(exitTimer);
      entranceAnim.stop();
      floatLoop.stop();
      auraLoop.stop();
      ambientLoop.stop();
    };
  }, [
    accentBarScaleX,
    ambientPulse,
    artworkFloatY,
    artworkOpacity,
    artworkScale,
    auraOpacity,
    auraScale,
    containerOpacity,
    heroScale,
    onFinish,
    progressTranslateX,
    subtitleOpacity,
    subtitleTranslateY,
    titleOpacity,
    titleTranslateY,
  ]);

  return (
    <Animated.View
      style={[
        styles.overlay,
        {
          opacity: containerOpacity,
          paddingTop: insets.top,
          paddingBottom: Math.max(insets.bottom, SPACING.xxl),
        },
      ]}
      pointerEvents="auto"
    >
      <Animated.View
        pointerEvents="none"
        style={[
          styles.ambientOrbWarm,
          {
            width: ambientOrbLarge,
            height: ambientOrbLarge,
            borderRadius: ambientOrbLarge / 2,
            transform: [{ scale: ambientPulse }],
          },
        ]}
      />
      <Animated.View
        pointerEvents="none"
        style={[
          styles.ambientOrbCool,
          {
            width: ambientOrbSmall,
            height: ambientOrbSmall,
            borderRadius: ambientOrbSmall / 2,
            transform: [{ scale: ambientPulse }],
          },
        ]}
      />

      <Animated.View
        style={[styles.centerContent, { transform: [{ scale: heroScale }] }]}
      >
        <View
          style={[
            styles.artworkStage,
            { width: artworkSize, height: artworkSize },
          ]}
        >
          <Animated.View
            style={[
              styles.auraRing,
              {
                width: artworkSize,
                height: artworkSize,
                borderRadius: artworkRadius,
                opacity: auraOpacity,
                transform: [{ scale: auraScale }],
              },
            ]}
          />

          <Animated.View
            style={[
              styles.artworkFrame,
              {
                width: artworkSize,
                height: artworkSize,
                borderRadius: artworkRadius,
                opacity: artworkOpacity,
                transform: [
                  { scale: artworkScale },
                  { translateY: artworkFloatY },
                ],
              },
            ]}
          >
            <Image
              source={APP_ASSETS.splashArtwork}
              style={styles.artworkImage}
              resizeMode="cover"
            />
          </Animated.View>
        </View>

        <Animated.View
          style={[
            styles.titleGroup,
            {
              opacity: titleOpacity,
              transform: [{ translateY: titleTranslateY }],
            },
          ]}
        >
          <Text style={[styles.brandName, { fontSize: scaleFont(34) }]}>
            Storegg
          </Text>
          <Animated.View
            style={[
              styles.accentBar,
              { transform: [{ scaleX: accentBarScaleX }] },
            ]}
          />
        </Animated.View>

        <Animated.Text
          style={[
            styles.tagline,
            {
              fontSize: scaleFont(14),
              opacity: subtitleOpacity,
              transform: [{ translateY: subtitleTranslateY }],
            },
          ]}
        >
          Shop Smart • Crack Eggs • Collect
        </Animated.Text>
      </Animated.View>

      <View style={styles.progressSection}>
        <View style={styles.progressTrack}>
          <Animated.View
            style={[
              styles.progressFill,
              { transform: [{ translateX: progressTranslateX }] },
            ]}
          />
        </View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    zIndex: 999,
    backgroundColor: COLORS.primary,
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: SPACING.xl,
    overflow: "hidden",
  },
  ambientOrbWarm: {
    position: "absolute",
    top: "12%",
    right: "-18%",
    backgroundColor: "rgba(245, 158, 11, 0.10)",
  },
  ambientOrbCool: {
    position: "absolute",
    bottom: "10%",
    left: "-15%",
    backgroundColor: "rgba(99, 102, 241, 0.14)",
  },
  centerContent: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  artworkStage: {
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  auraRing: {
    position: "absolute",
    borderWidth: 1.5,
    borderColor: "rgba(245, 158, 11, 0.45)",
    backgroundColor: "rgba(245, 158, 11, 0.05)",
  },
  artworkFrame: {
    overflow: "hidden",
    borderWidth: 0,
    backgroundColor: COLORS.primary,
  },
  artworkImage: {
    width: "100%",
    height: "100%",
  },
  titleGroup: {
    marginTop: SPACING.xl,
    alignItems: "center",
  },
  brandName: {
    color: COLORS.textOnPrimary,
    fontWeight: "800",
    letterSpacing: 1.2,
  },
  accentBar: {
    marginTop: SPACING.sm,
    width: 44,
    height: 3.5,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.accent,
  },
  tagline: {
    marginTop: SPACING.md,
    color: "rgba(255, 255, 255, 0.8)",
    fontWeight: "500",
    textAlign: "center",
    letterSpacing: 0.3,
  },
  progressSection: {
    paddingBottom: SPACING.xl,
    alignItems: "center",
  },
  progressTrack: {
    width: PROGRESS_TRACK_WIDTH,
    height: 4,
    borderRadius: RADIUS.full,
    backgroundColor: "rgba(255, 255, 255, 0.18)",
    overflow: "hidden",
  },
  progressFill: {
    width: PROGRESS_TRACK_WIDTH,
    height: "100%",
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.accent,
  },
});
