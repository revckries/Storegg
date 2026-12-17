import React, { useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { EggStage } from "@/src/frontend/components/minigame/EggStage";
import { PrizeLegend } from "@/src/frontend/components/minigame/PrizeLegend";
import { TokenIndicator } from "@/src/frontend/components/minigame/TokenIndicator";
import { AppHeader } from "@/src/frontend/components/ui/AppHeader";
import { CoinBadge } from "@/src/frontend/components/ui/CoinBadge";
import { ConfirmModal } from "@/src/frontend/components/ui/ConfirmModal";
import { ScreenContainer } from "@/src/frontend/components/ui/ScreenContainer";
import { useStore } from "@/src/frontend/context/StoreContext";
import { COLORS, SPACING } from "@/src/frontend/theme";
import { triggerHaptic } from "@/src/frontend/utils/haptics";
import { useResponsive } from "@/src/frontend/utils/responsive";

export function MinigameScreen() {
  const { balance, tokensLeft, maxTokens, crackEgg } = useStore();
  const { horizontalPadding } = useResponsive();
  const [noTokenModalVisible, setNoTokenModalVisible] = useState(false);

  const handleAttemptCrack = () => {
    triggerHaptic("medium");
    const result = crackEgg();
    if (!result.ok || !result.data) {
      triggerHaptic("warning");
      return { ok: false, error: result.error };
    }

    setTimeout(() => {
      triggerHaptic("success");
    }, 400);

    return {
      ok: true,
      prize: result.data.prize,
    };
  };

  return (
    <View style={styles.root}>
      <AppHeader
        title="Egg Minigame"
        subtitle="Crack eggs to earn coins"
        showBack
        rightElement={<CoinBadge balance={balance} compact showLabel={false} />}
      />

      <ScreenContainer>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[
            styles.scrollContent,
            { paddingHorizontal: horizontalPadding },
          ]}
        >
          <TokenIndicator tokensLeft={tokensLeft} maxTokens={maxTokens} />

          <EggStage
            tokensLeft={tokensLeft}
            onAttemptCrack={handleAttemptCrack}
            onNoTokens={() => setNoTokenModalVisible(true)}
          />

          <PrizeLegend />
        </ScrollView>
      </ScreenContainer>

      <ConfirmModal
        visible={noTokenModalVisible}
        tone="warning"
        title="No Tokens Remaining"
        message="You have used all your egg tokens for this session. Browse the marketplace or resell owned items for more coins."
        confirmLabel="Got It"
        onConfirm={() => setNoTokenModalVisible(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: SPACING.lg,
    gap: SPACING.lg,
  },
});
