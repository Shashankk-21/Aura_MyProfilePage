export interface UserData {
  name: string;
  college: string;
  auraId: string;
  isPaid: boolean;
  avatarUrl: string;
  role: string;
  level: number;
  stats: {
    energy: number;
    creativity: number;
    charisma: number;
  };
}
