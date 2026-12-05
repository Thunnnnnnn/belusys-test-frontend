import { handleResponse } from "../utils/handleResponse";
import api from "./api";
import { IResponse } from "../model/response";
import { IGender } from "../model/gender";

export const getGenders = async (): Promise<IResponse<IGender[]>> => {
    try {
        const res = await handleResponse<IGender[]>(api.get("/genders"));
        return res;
    } catch (error) {
        console.error("Failed to fetch genders:", error);
        throw error;
    }
};