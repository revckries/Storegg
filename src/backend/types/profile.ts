export interface UserProfile {
  name: string;
  username: string;
  email: string;
  bio: string;
  avatarColor: string;
  memberSince: string;
}

export type ProfileUpdateInput = Partial<
  Pick<UserProfile, "name" | "username" | "email" | "bio" | "avatarColor">
>;
