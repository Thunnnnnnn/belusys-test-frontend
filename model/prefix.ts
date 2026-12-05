import { IGender } from "./gender";

export interface IPrefix {
    id: number;
    name: string;
    short_name: string;
    gender_id: number;
    gender: IGender;
    sort_order: number;
    is_active: boolean;
}