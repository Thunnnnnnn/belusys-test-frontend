import { handleResponse } from "../utils/handleResponse";
import api from "./api";
import { IResponse } from "../model/response";
import { IGradeLevel } from "../model/gradeLevel";

export const getGradeLevels = async (): Promise<IResponse<IGradeLevel[]>> => {
    try {
        const res = await handleResponse<IGradeLevel[]>(api.get("/grade-levels"));
        return res;
    } catch (error) {
        console.error("Failed to fetch grade levels:", error);
        throw error;
    }
};