import type { IPrefix } from "./prefix";

export interface ITeacher {
  id: number;
  teacher_code: string;
  prefix_id: number;
  prefix: IPrefix | null;
  first_name: string;
  last_name: string;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
