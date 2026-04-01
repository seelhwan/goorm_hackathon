export type UserLevel = "L1" | "L2" | "L3";
export type ProjectStatus = "IN_PROGRESS" | "DONE";

export interface Project {
  id: string;
  name: string;
  period: string;
  status: ProjectStatus;
  description?: string;
}

export interface Member {
  id: string;
  name: string;
  role: string;
  level: UserLevel;
}
