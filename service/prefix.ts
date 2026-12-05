import { handleResponse } from "../utils/handleResponse";
import api from "./api";
import { IResponse } from "../model/response";
import { IPrefix } from "../model/prefix";

export const getPrefixes = async (): Promise<IResponse<IPrefix[]>> => {
    try {
        const res = await handleResponse<IPrefix[]>(api.get("/prefixes"));
        return res;
    } catch (error) {
        console.error("Failed to fetch prefixes:", error);
        throw error;
    }
};