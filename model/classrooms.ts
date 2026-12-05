import { IGradeLevel } from "./gradeLevel";
import { ITeacher } from "./teacher";

export interface IClassroom {
  id: number;
  room_no: string;
  room_name: string;
  academic_year: number;
  grade_level_id: number | null;
  grade_level: IGradeLevel | null;
  homeroom_teacher_id: number | null;
  homeroom_teacher: ITeacher | null;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}

export interface ICreateClassroom {
  room_no: string;
  room_name: string;
  academic_year: number;
  grade_level_id: number;
  homeroom_teacher_id: number;
}

export interface IUpdateClassroom {
  room_no?: string;
  room_name?: string;
  academic_year?: number;
  grade_level_id?: number;
  homeroom_teacher_id?: number;
}
