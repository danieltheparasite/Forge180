export interface Week { n: number; title: string; goal: string; start: number; end: number }
export interface P1Day { day: number; week: number; title: string; resource: string; tasks: string[]; output: string }
export interface P2Day { day: number; week: number; genre: string; repo: string; what: string; stack: string; wow: string }
export type Diff = "E" | "M" | "H";
export interface LcProblem { id: number; title: string; diff: Diff; revisit?: boolean }
export type PathId = "p1" | "p2";
export type BriefKind = "p1" | "p2" | "lc";

export interface OperatorProfile {
  /** display name on cards and the public wall */
  name?: string;
  /** a hand-drawn avatar as AvatarJSON (see lib/avatar.ts), kept loose so older saves never break */
  avatar?: unknown;
  /** a tiny pixel portrait (PNG data URL) rendered from the avatar */
  thumb?: string;
  title?: string;
  bio?: string;
  /** show up on the public wall when signed in */
  public?: boolean;
}

export interface UserState {
  startedAt?: string;
  dailyTime?: string;
  done: Record<string, string>;
  journal: Record<string, string>;
  claimed: Record<string, { sticker: string; bonus: number }>;
  visited: Record<string, string>;
  settings: { theme: "light" | "dark"; path: PathId; sound: boolean };
  profile?: OperatorProfile;
  updatedAt: string;
}
