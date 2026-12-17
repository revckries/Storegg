import {
  AVATAR_COLORS,
  createDefaultProfile,
  getInitials,
  validateAndUpdateProfile,
} from "@/src/backend/services/profileService";

describe("profileService", () => {
  it("creates default user profile with valid defaults", () => {
    const profile = createDefaultProfile();
    expect(profile.name).toBe("Storegg Explorer");
    expect(profile.username).toBe("@storegg_user");
    expect(profile.avatarColor).toBe(AVATAR_COLORS[0]);
  });

  it("extracts initials properly from names", () => {
    expect(getInitials("Christine Tan")).toBe("CT");
    expect(getInitials("Storegg")).toBe("ST");
    expect(getInitials("   ")).toBe("SG");
  });

  it("updates profile and normalizes @ on username", () => {
    const current = createDefaultProfile();
    const result = validateAndUpdateProfile(current, {
      name: "  Alex Rivera ",
      username: "alex_r",
      email: "alex@example.com",
      bio: "Collector",
      avatarColor: AVATAR_COLORS[2],
    });

    expect(result.ok).toBe(true);
    expect(result.data?.name).toBe("Alex Rivera");
    expect(result.data?.username).toBe("@alex_r");
    expect(result.data?.email).toBe("alex@example.com");
    expect(result.data?.avatarColor).toBe(AVATAR_COLORS[2]);
  });

  it("rejects short names, empty usernames, and invalid emails", () => {
    const current = createDefaultProfile();

    const shortName = validateAndUpdateProfile(current, { name: "A" });
    expect(shortName.ok).toBe(false);
    expect(shortName.error).toMatch(/at least 2/i);

    const emptyUser = validateAndUpdateProfile(current, { username: "@" });
    expect(emptyUser.ok).toBe(false);
    expect(emptyUser.error).toMatch(/username/i);

    const badEmail = validateAndUpdateProfile(current, {
      email: "not-an-email",
    });
    expect(badEmail.ok).toBe(false);
    expect(badEmail.error).toMatch(/email/i);
  });
});
