import type { ActionResult, ProfileUpdateInput, UserProfile } from "../types";

export const AVATAR_COLORS = [
  "#2E3780",
  "#0D9488",
  "#D97706",
  "#E11D48",
  "#7C3AED",
  "#2563EB",
] as const;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function createDefaultProfile(): UserProfile {
  return {
    name: "Storegg Explorer",
    username: "@storegg_user",
    email: "explorer@storegg.app",
    bio: "Discovering great finds and cracking lucky eggs.",
    avatarColor: AVATAR_COLORS[0],
    memberSince: new Date().toISOString(),
  };
}

export function getInitials(name: string): string {
  const parts = name
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  if (parts.length === 0) {
    return "SG";
  }

  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }

  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function validateAndUpdateProfile(
  current: UserProfile,
  patch: ProfileUpdateInput
): ActionResult<UserProfile> {
  const nextName = patch.name !== undefined ? patch.name.trim() : current.name;
  if (nextName.length < 2) {
    return {
      ok: false,
      error: "Name must be at least 2 characters long.",
    };
  }

  const rawUsername =
    patch.username !== undefined
      ? patch.username.trim().replace(/\s+/g, "")
      : current.username;

  if (!rawUsername || rawUsername === "@") {
    return {
      ok: false,
      error: "Username cannot be empty.",
    };
  }

  const nextUsername = rawUsername.startsWith("@")
    ? rawUsername
    : `@${rawUsername}`;

  const nextEmail =
    patch.email !== undefined ? patch.email.trim() : current.email;

  if (nextEmail.length > 0 && !EMAIL_REGEX.test(nextEmail)) {
    return {
      ok: false,
      error: "Please enter a valid email address.",
    };
  }

  const nextBio = patch.bio !== undefined ? patch.bio.trim() : current.bio;
  const nextAvatarColor =
    patch.avatarColor &&
    (AVATAR_COLORS as readonly string[]).includes(patch.avatarColor)
      ? patch.avatarColor
      : current.avatarColor;

  return {
    ok: true,
    data: {
      ...current,
      name: nextName,
      username: nextUsername,
      email: nextEmail,
      bio: nextBio,
      avatarColor: nextAvatarColor,
    },
  };
}
