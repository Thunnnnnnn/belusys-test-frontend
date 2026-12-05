import { IPrefix } from "./prefix";
import { IGender } from "./gender";
import { IGradeLevel } from "./gradeLevel";

export interface IStudent {
    id: number;
    student_code: string;
    prefix_id: number | null;
    prefix: IPrefix | null;
    first_name: string;
    last_name: string;
    gender_id: number | null;
    gender: IGender | null;
    birth_date: string | null;
    grade_level_id: number | null;
    grade_level: IGradeLevel | null;
    created_at: string;
    updated_at: string;
    deleted_at: string | null;
}

export interface ICreateStudent {
    student_code: string;
    prefix_id: number;
    first_name: string;
    last_name: string;
    gender_id: number;
    birth_date: string;
    grade_level_id: number;
}

export interface IUpdateStudent {
    student_code?: string;
    prefix_id?: number;
    first_name?: string;
    last_name?: string;
    gender_id?: number;
    birth_date?: string;
    grade_level_id?: number;
}