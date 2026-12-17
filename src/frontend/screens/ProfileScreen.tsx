import React, { useState } from "react";
import { useRouter } from "expo-router";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { EditProfileModal } from "@/src/frontend/components/profile/EditProfileModal";
import { ProfileAvatar } from "@/src/frontend/components/profile/ProfileAvatar";
import { ProfileMenuItem } from "@/src/frontend/components/profile/ProfileMenuItem";
import { ProfileStatCard } from "@/src/frontend/components/profile/ProfileStatCard";
import { AppButton } from "@/src/frontend/components/ui/AppButton";
import { AppHeader } from "@/src/frontend/components/ui/AppHeader";
import { CoinBadge } from "@/src/frontend/components/ui/CoinBadge";
import { ConfirmModal } from "@/src/frontend/components/ui/ConfirmModal";
import { ScreenContainer } from "@/src/frontend/components/ui/ScreenContainer";
import { useStore } from "@/src/frontend/context/StoreContext";
import { COLORS, RADIUS, SHADOWS, SPACING } from "@/src/frontend/theme";
import { formatCoins } from "@/src/frontend/utils/format";
import { triggerHaptic } from "@/src/frontend/utils/haptics";
import { useResponsive } from "@/src/frontend/utils/responsive";

function formatMemberDate(isoDate: string): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) {
    return "Member";
  }
  return `Joined ${parsed.toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  })}`;
}

export function ProfileScreen() {
  const router = useRouter();
  const {
    balance,
    tokensLeft,
    maxTokens,
    portfolioSummary,
    profile,
    updateProfile,
    resetSession,
  } = useStore();

  const { isTablet, horizontalPadding, cardGap, getColumnCardWidth } =
    useResponsive();

  const [editModalVisible, setEditModalVisible] = useState(false);
  const [resetConfirmVisible, setResetConfirmVisible] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);

  const statColumns = isTablet ? 4 : 2;
  const statCardWidth = getColumnCardWidth(statColumns);

  const handleConfirmReset = () => {
    resetSession();
    setResetConfirmVisible(false);
    triggerHaptic("success");
    setFeedbackMessage(
      "Your demo wallet has been reset to 500 coins, 5 egg tokens, and an empty inventory."
    );
  };

  return (
    <View style={styles.root}>
      <AppHeader
        title="Profile"
        subtitle="Account & wallet overview"
        rightElement={
          <CoinBadge
            balance={balance}
            compact
            showLabel={false}
            onPress={() => router.push("/minigame")}
          />
        }
      />

      <ScreenContainer>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[
            styles.scrollContent,
            { paddingHorizontal: horizontalPadding },
          ]}
        >
          <View style={[styles.heroCard, isTablet && styles.heroCardTablet]}>
            <View
              style={[
                styles.heroIdentity,
                isTablet && styles.heroIdentityTablet,
              ]}
            >
              <ProfileAvatar
                name={profile.name}
                color={profile.avatarColor}
                size={isTablet ? 82 : 72}
              />

              <View
                style={[
                  styles.heroTextColumn,
                  !isTablet && styles.heroTextCentered,
                ]}
              >
                <Text numberOfLines={1} style={styles.profileName}>
                  {profile.name}
                </Text>
                <Text numberOfLines={1} style={styles.profileUsername}>
                  {profile.username}
                </Text>
                {profile.email ? (
                  <Text numberOfLines={1} style={styles.profileEmail}>
                    {profile.email}
                  </Text>
                ) : null}
                {profile.bio ? (
                  <Text
                    style={[
                      styles.profileBio,
                      !isTablet && styles.profileBioCentered,
                    ]}
                  >
                    {profile.bio}
                  </Text>
                ) : null}

                <View style={styles.memberBadge}>
                  <Text style={styles.memberBadgeText}>
                    {formatMemberDate(profile.memberSince)}
                  </Text>
                </View>
              </View>
            </View>

            <View
              style={[
                styles.heroEditAction,
                !isTablet && styles.heroEditActionPhone,
              ]}
            >
              <AppButton
                label="Edit Profile"
                variant="secondary"
                size="sm"
                icon="create-outline"
                onPress={() => setEditModalVisible(true)}
                fullWidth={!isTablet}
              />
            </View>
          </View>

          <Text style={styles.sectionTitle}>Wallet & Activity</Text>
          <View style={[styles.statsGrid, { gap: cardGap }]}>
            <ProfileStatCard
              icon="wallet-outline"
              iconColor={COLORS.accentDark}
              iconBg={COLORS.accentSoft}
              value={formatCoins(balance)}
              label="Coins Balance"
              width={statCardWidth}
            />
            <ProfileStatCard
              icon="bag-handle-outline"
              iconColor={COLORS.primary}
              iconBg={COLORS.primarySoft}
              value={String(portfolioSummary.totalItems)}
              label="Items Owned"
              width={statCardWidth}
            />
            <ProfileStatCard
              icon="trending-up-outline"
              iconColor={COLORS.success}
              iconBg={COLORS.successSoft}
              value={formatCoins(portfolioSummary.totalValue)}
              label="Resell Value"
              width={statCardWidth}
            />
            <ProfileStatCard
              icon="egg-outline"
              iconColor={COLORS.accentDark}
              iconBg={COLORS.accentSoft}
              value={`${tokensLeft} / ${maxTokens}`}
              label="Egg Tokens"
              width={statCardWidth}
            />
          </View>

          <Text style={styles.sectionTitle}>Quick Actions & Settings</Text>
          <View style={styles.menuCard}>
            <ProfileMenuItem
              icon="bag-outline"
              title="My Products"
              subtitle="Inspect or resell your purchased items"
              badgeText={`${portfolioSummary.totalItems} items`}
              onPress={() => router.navigate("/my-products")}
              showDivider
            />
            <ProfileMenuItem
              icon="egg-outline"
              title="Egg Minigame"
              subtitle="Crack eggs to earn bonus coins"
              badgeText={`${tokensLeft}/${maxTokens} left`}
              onPress={() => router.navigate("/minigame")}
              showDivider
            />
            <ProfileMenuItem
              icon="person-circle-outline"
              title="Edit Profile Details"
              subtitle="Update name, username, bio, and avatar color"
              onPress={() => setEditModalVisible(true)}
              showDivider
            />
            <ProfileMenuItem
              icon="refresh-circle-outline"
              title="Reset Demo Session"
              subtitle="Restore 500 coins, 5 tokens, and clear inventory"
              tone="danger"
              onPress={() => setResetConfirmVisible(true)}
            />
          </View>

          <Text style={styles.versionFooter}>Storegg App • Version 1.0.0</Text>
        </ScrollView>
      </ScreenContainer>

      <EditProfileModal
        visible={editModalVisible}
        profile={profile}
        onClose={() => setEditModalVisible(false)}
        onSave={updateProfile}
      />

      <ConfirmModal
        visible={resetConfirmVisible}
        tone="warning"
        title="Reset Demo Session?"
        message="This will reset your wallet to 500 coins, restore 5 egg tokens, and clear your purchased items."
        confirmLabel="Reset Session"
        confirmVariant="danger"
        cancelLabel="Cancel"
        onConfirm={handleConfirmReset}
        onCancel={() => setResetConfirmVisible(false)}
      />

      <ConfirmModal
        visible={Boolean(feedbackMessage)}
        tone="success"
        title="Session Reset"
        message={feedbackMessage ?? ""}
        confirmLabel="OK"
        onConfirm={() => setFeedbackMessage(null)}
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
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.xxxl,
  },
  heroCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.xl,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.xl,
    ...SHADOWS.sm,
  },
  heroCardTablet: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: SPACING.xl,
  },
  heroIdentity: {
    alignItems: "center",
  },
  heroIdentityTablet: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.xl,
  },
  heroTextColumn: {
    flex: 1,
    marginTop: SPACING.md,
  },
  heroTextCentered: {
    alignItems: "center",
    width: "100%",
  },
  profileName: {
    fontSize: 20,
    fontWeight: "800",
    color: COLORS.textPrimary,
  },
  profileUsername: {
    marginTop: 2,
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.primary,
  },
  profileEmail: {
    marginTop: 2,
    fontSize: 13,
    color: COLORS.textSecondary,
  },
  profileBio: {
    marginTop: SPACING.sm,
    fontSize: 13,
    lineHeight: 19,
    color: COLORS.textSecondary,
  },
  profileBioCentered: {
    textAlign: "center",
    maxWidth: 320,
  },
  memberBadge: {
    marginTop: SPACING.md,
    backgroundColor: COLORS.surfaceMuted,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: SPACING.md,
    paddingVertical: 4,
    borderRadius: RADIUS.full,
    alignSelf: "center",
  },
  memberBadgeText: {
    fontSize: 11,
    fontWeight: "600",
    color: COLORS.textSecondary,
  },
  heroEditAction: {
    alignSelf: "flex-start",
  },
  heroEditActionPhone: {
    marginTop: SPACING.lg,
    width: "100%",
  },
  sectionTitle: {
    marginTop: SPACING.xl,
    marginBottom: SPACING.md,
    fontSize: 15,
    fontWeight: "700",
    color: COLORS.textPrimary,
  },
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  menuCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.xl,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: "hidden",
    ...SHADOWS.sm,
  },
  versionFooter: {
    marginTop: SPACING.xl,
    fontSize: 12,
    fontWeight: "500",
    color: COLORS.textMuted,
    textAlign: "center",
  },
});
