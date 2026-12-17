import React, { useEffect, useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { AVATAR_COLORS } from "@/src/backend/services/profileService";
import type { ActionResult, ProfileUpdateInput, UserProfile } from "@/src/backend/types";
import { AppButton } from "@/src/frontend/components/ui/AppButton";
import { COLORS, RADIUS, SHADOWS, SPACING } from "@/src/frontend/theme";

interface EditProfileModalProps {
  visible: boolean;
  profile: UserProfile;
  onClose: () => void;
  onSave: (patch: ProfileUpdateInput) => ActionResult<UserProfile>;
}

export function EditProfileModal({
  visible,
  profile,
  onClose,
  onSave,
}: EditProfileModalProps) {
  const [name, setName] = useState(profile.name);
  const [username, setUsername] = useState(profile.username);
  const [email, setEmail] = useState(profile.email);
  const [bio, setBio] = useState(profile.bio);
  const [avatarColor, setAvatarColor] = useState(profile.avatarColor);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (visible) {
      setName(profile.name);
      setUsername(profile.username);
      setEmail(profile.email);
      setBio(profile.bio);
      setAvatarColor(profile.avatarColor);
      setErrorMessage(null);
    }
  }, [visible, profile]);

  const handleSave = () => {
    const result = onSave({ name, username, email, bio, avatarColor });
    if (!result.ok) {
      setErrorMessage(result.error ?? "Failed to update profile.");
      return;
    }
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={styles.keyboardWrapper}
      >
        <Pressable style={styles.overlay} onPress={onClose}>
          <Pressable style={styles.card} onPress={() => {}}>
            <View style={styles.headerRow}>
              <Text style={styles.headerTitle}>Edit Profile</Text>
              <TouchableOpacity
                onPress={onClose}
                accessibilityRole="button"
                accessibilityLabel="Close edit profile"
                style={styles.closeButton}
                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
              >
                <Ionicons name="close" size={20} color={COLORS.textSecondary} />
              </TouchableOpacity>
            </View>

            <ScrollView
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
              contentContainerStyle={styles.formBody}
            >
              {errorMessage ? (
                <View style={styles.errorBanner}>
                  <Ionicons name="alert-circle" size={16} color={COLORS.danger} />
                  <Text style={styles.errorText}>{errorMessage}</Text>
                </View>
              ) : null}

              <Text style={styles.fieldLabel}>Avatar Color</Text>
              <View style={styles.colorRow}>
                {AVATAR_COLORS.map((color) => {
                  const selected = color === avatarColor;
                  return (
                    <TouchableOpacity
                      key={color}
                      onPress={() => setAvatarColor(color)}
                      accessibilityRole="button"
                      accessibilityLabel={`Select avatar color ${color}`}
                      accessibilityState={{ selected }}
                      style={[
                        styles.colorSwatch,
                        { backgroundColor: color },
                        selected && styles.colorSwatchSelected,
                      ]}
                    >
                      {selected ? (
                        <Ionicons
                          name="checkmark"
                          size={18}
                          color={COLORS.textOnPrimary}
                        />
                      ) : null}
                    </TouchableOpacity>
                  );
                })}
              </View>

              <Text style={styles.fieldLabel}>Display Name</Text>
              <TextInput
                value={name}
                onChangeText={setName}
                placeholder="Your name"
                placeholderTextColor={COLORS.textMuted}
                style={styles.input}
                maxLength={40}
              />

              <Text style={styles.fieldLabel}>Username</Text>
              <TextInput
                value={username}
                onChangeText={setUsername}
                placeholder="@username"
                placeholderTextColor={COLORS.textMuted}
                autoCapitalize="none"
                autoCorrect={false}
                style={styles.input}
                maxLength={30}
              />

              <Text style={styles.fieldLabel}>Email</Text>
              <TextInput
                value={email}
                onChangeText={setEmail}
                placeholder="you@example.com"
                placeholderTextColor={COLORS.textMuted}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                style={styles.input}
                maxLength={60}
              />

              <Text style={styles.fieldLabel}>Bio</Text>
              <TextInput
                value={bio}
                onChangeText={setBio}
                placeholder="Short bio..."
                placeholderTextColor={COLORS.textMuted}
                multiline
                numberOfLines={3}
                style={[styles.input, styles.bioInput]}
                maxLength={140}
              />
            </ScrollView>

            <View style={styles.footerActions}>
              <AppButton
                label="Cancel"
                variant="outline"
                onPress={onClose}
                style={styles.actionBtn}
              />
              <AppButton
                label="Save Changes"
                variant="primary"
                onPress={handleSave}
                style={styles.actionBtn}
              />
            </View>
          </Pressable>
        </Pressable>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  keyboardWrapper: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    backgroundColor: COLORS.overlay,
    justifyContent: "center",
    alignItems: "center",
    padding: SPACING.lg,
  },
  card: {
    width: "100%",
    maxWidth: 480,
    maxHeight: "88%",
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.xl,
    padding: SPACING.xl,
    ...SHADOWS.lg,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingBottom: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.divider,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: COLORS.textPrimary,
  },
  closeButton: {
    width: 36,
    height: 36,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.surfaceMuted,
    alignItems: "center",
    justifyContent: "center",
  },
  formBody: {
    paddingVertical: SPACING.md,
  },
  errorBanner: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm,
    backgroundColor: COLORS.dangerSoft,
    padding: SPACING.md,
    borderRadius: RADIUS.md,
    marginBottom: SPACING.md,
  },
  errorText: {
    flex: 1,
    fontSize: 13,
    fontWeight: "600",
    color: COLORS.danger,
  },
  fieldLabel: {
    marginTop: SPACING.md,
    marginBottom: SPACING.xs + 2,
    fontSize: 13,
    fontWeight: "600",
    color: COLORS.textSecondary,
  },
  colorRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: SPACING.sm + 2,
    marginBottom: SPACING.xs,
  },
  colorSwatch: {
    width: 38,
    height: 38,
    borderRadius: RADIUS.full,
    alignItems: "center",
    justifyContent: "center",
  },
  colorSwatchSelected: {
    borderWidth: 2.5,
    borderColor: COLORS.accent,
  },
  input: {
    backgroundColor: COLORS.surfaceMuted,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm + 2,
    fontSize: 15,
    color: COLORS.textPrimary,
    minHeight: 44,
  },
  bioInput: {
    minHeight: 82,
    textAlignVertical: "top",
  },
  footerActions: {
    marginTop: SPACING.md,
    paddingTop: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.divider,
    flexDirection: "row",
    gap: SPACING.md,
  },
  actionBtn: {
    flex: 1,
  },
});
