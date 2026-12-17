import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  type ImageSourcePropType,
} from "react-native";
import type { Prize, PrizeTier } from "@/src/backend/types";
import { APP_ASSETS } from "@/src/constants/assets";
import { AppButton } from "@/src/frontend/components/ui/AppButton";
import { COLORS, RADIUS, SHADOWS, SPACING } from "@/src/frontend/theme";
import { useResponsive } from "@/src/frontend/utils/responsive";

export type EggPhase = "idle" | "cracking" | "revealed";

const PRIZE_IMAGES: Record<PrizeTier, ImageSourcePropType> = {
  gold: APP_ASSETS.goldCoin,
  silver: APP_ASSETS.silverCoin,
  bronze: APP_ASSETS.bronzeCoin,
};

interface EggStageProps {
  tokensLeft: number;
  onAttemptCrack: () => { ok: boolean; prize?: Prize; error?: string };
  onNoTokens: () => void;
}

export function EggStage({
  tokensLeft,
  onAttemptCrack,
  onNoTokens,
}: EggStageProps) {
  const { eggSize, scaleFont } = useResponsive();
  const [phase, setPhase] = useState<EggPhase>("idle");
  const [currentPrize, setCurrentPrize] = useState<Prize | null>(null);

  const topOffsetAnim = useRef(new Animated.Value(0)).current;
  const bottomOffsetAnim = useRef(new Animated.Value(0)).current;
  const coinScaleAnim = useRef(new Animated.Value(0)).current;
  const coinRiseAnim = useRef(new Animated.Value(20)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (phase !== "idle" || tokensLeft <= 0) {
      pulseAnim.setValue(1);
      return;
    }

    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.04,
          duration: 900,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 900,
          useNativeDriver: true,
        }),
      ])
    );

    loop.start();
    return () => loop.stop();
  }, [phase, tokensLeft, pulseAnim]);

  const handleCrackPress = () => {
    if (phase !== "idle") return;

    if (tokensLeft <= 0) {
      onNoTokens();
      return;
    }

    const outcome = onAttemptCrack();
    if (!outcome.ok || !outcome.prize) {
      onNoTokens();
      return;
    }

    setCurrentPrize(outcome.prize);
    setPhase("cracking");
    topOffsetAnim.setValue(0);
    bottomOffsetAnim.setValue(0);
    coinScaleAnim.setValue(0.2);
    coinRiseAnim.setValue(24);

    const crackDistance = Math.round(eggSize * 0.24);

    Animated.parallel([
      Animated.timing(topOffsetAnim, {
        toValue: -crackDistance,
        duration: 420,
        useNativeDriver: true,
      }),
      Animated.timing(bottomOffsetAnim, {
        toValue: crackDistance,
        duration: 420,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setPhase("revealed");
      Animated.parallel([
        Animated.spring(coinScaleAnim, {
          toValue: 1,
          friction: 5,
          useNativeDriver: true,
        }),
        Animated.timing(coinRiseAnim, {
          toValue: 0,
          duration: 320,
          useNativeDriver: true,
        }),
      ]).start();
    });
  };

  const handleReset = () => {
    setPhase("idle");
    setCurrentPrize(null);
    topOffsetAnim.setValue(0);
    bottomOffsetAnim.setValue(0);
    coinScaleAnim.setValue(0);
    coinRiseAnim.setValue(20);
  };

  const stageWidth = Math.round(eggSize * 1.35);
  const stageHeight = Math.round(eggSize * 1.25);
  const coinSize = Math.round(eggSize * 0.42);
  const outOfTokens = tokensLeft <= 0;

  return (
    <View style={styles.card}>
      <Text style={[styles.promptTitle, { fontSize: scaleFont(18) }]}>
        {phase === "idle"
          ? outOfTokens
            ? "No tokens left this session"
            : "Tap the egg to crack it!"
          : phase === "cracking"
          ? "Cracking open..."
          : `You won a ${currentPrize?.name ?? "Coin"}!`}
      </Text>

      <Text style={styles.promptSubtitle}>
        {phase === "idle"
          ? outOfTokens
            ? "Browse the marketplace or resell items to manage your balance."
            : "Each crack costs 1 token and rewards random coins."
          : phase === "cracking"
          ? "Let's see what's inside..."
          : `+${currentPrize?.value ?? 0} coins have been added to your wallet.`}
      </Text>

      <View
        style={[
          styles.stageBox,
          { width: stageWidth, height: stageHeight },
        ]}
      >
        {phase === "idle" ? (
          <TouchableOpacity
            onPress={handleCrackPress}
            activeOpacity={0.85}
            accessibilityRole="button"
            accessibilityLabel={
              outOfTokens ? "No tokens remaining" : "Crack egg to win coins"
            }
          >
            <Animated.Image
              source={APP_ASSETS.eggFull}
              style={[
                { width: eggSize, height: eggSize },
                outOfTokens && styles.dimmedEgg,
                { transform: [{ scale: pulseAnim }] },
              ]}
              resizeMode="contain"
            />
          </TouchableOpacity>
        ) : null}

        {phase === "cracking" ? (
          <View style={styles.centeredLayers}>
            <Animated.Image
              source={APP_ASSETS.eggTop}
              style={[
                styles.layerImage,
                {
                  width: eggSize,
                  height: eggSize,
                  transform: [{ translateY: topOffsetAnim }],
                },
              ]}
              resizeMode="contain"
            />
            <Animated.Image
              source={APP_ASSETS.eggBottom}
              style={[
                styles.layerImage,
                {
                  width: eggSize,
                  height: eggSize,
                  transform: [{ translateY: bottomOffsetAnim }],
                },
              ]}
              resizeMode="contain"
            />
          </View>
        ) : null}

        {phase === "revealed" ? (
          <View style={styles.revealedBox}>
            {currentPrize ? (
              <Animated.Image
                source={PRIZE_IMAGES[currentPrize.tier]}
                style={[
                  {
                    width: coinSize,
                    height: coinSize,
                    marginBottom: -Math.round(eggSize * 0.12),
                    zIndex: 2,
                  },
                  {
                    transform: [
                      { scale: coinScaleAnim },
                      { translateY: coinRiseAnim },
                    ],
                  },
                ]}
                resizeMode="contain"
              />
            ) : null}
            <Image
              source={APP_ASSETS.eggBroken}
              style={{ width: eggSize, height: Math.round(eggSize * 0.85) }}
              resizeMode="contain"
            />
          </View>
        ) : null}
      </View>

      <View style={styles.actionArea}>
        {phase === "idle" ? (
          <AppButton
            label={outOfTokens ? "Out of Tokens" : "Crack Egg (1 Token)"}
            icon={outOfTokens ? "lock-closed-outline" : undefined}
            variant={outOfTokens ? "secondary" : "primary"}
            disabled={outOfTokens}
            onPress={handleCrackPress}
            fullWidth
          />
        ) : null}

        {phase === "revealed" ? (
          <AppButton
            label={outOfTokens ? "Done" : "Play Again"}
            icon={outOfTokens ? "checkmark-circle-outline" : "refresh"}
            variant={outOfTokens ? "secondary" : "success"}
            onPress={handleReset}
            fullWidth
          />
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "100%",
    maxWidth: 420,
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.xl,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.xl,
    alignItems: "center",
    ...SHADOWS.md,
  },
  promptTitle: {
    fontWeight: "700",
    color: COLORS.textPrimary,
    textAlign: "center",
  },
  promptSubtitle: {
    marginTop: SPACING.xs,
    fontSize: 13,
    lineHeight: 19,
    color: COLORS.textSecondary,
    textAlign: "center",
    maxWidth: 300,
  },
  stageBox: {
    marginVertical: SPACING.md,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  dimmedEgg: {
    opacity: 0.45,
  },
  centeredLayers: {
    width: "100%",
    height: "100%",
    alignItems: "center",
    justifyContent: "center",
  },
  layerImage: {
    position: "absolute",
  },
  revealedBox: {
    alignItems: "center",
    justifyContent: "center",
  },
  actionArea: {
    width: "100%",
    minHeight: 48,
    justifyContent: "center",
  },
});
