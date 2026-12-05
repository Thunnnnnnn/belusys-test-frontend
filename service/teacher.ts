import { handleResponse } from "../utils/handleResponse";
import api from "./api";
import { IResponse } from "../model/response";
import { ITeacher } from "../model/teacher";

export const getTeachers = async (): Promise<IResponse<ITeacher[]>> => {
    try {
        const res = await handleResponse<ITeacher[]>(api.get("/teachers"));
        return res;
    } catch (error) {
        console.error("Failed to fetch teachers:", error);
        throw error;
    }
};