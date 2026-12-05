import { handleResponse } from "../utils/handleResponse";
import api from "./api";
import type { IResponse } from "../model/response";
import type { IClassroom, ICreateClassroom, IUpdateClassroom } from "../model/classrooms";

interface ClassroomPage {
    data: IClassroom[];
    total: number;
}

export const getClassrooms = async (searchText: string, page: number, limit: number): Promise<IResponse<ClassroomPage>> => {
    try {
        const res = await handleResponse<ClassroomPage>(api.get("/classrooms", {
            params: { search: searchText, page, limit },
        }));
        return res;
    } catch (error) {
        console.error("Failed to fetch classrooms:", error);
        throw error;
    }
};

export const getClassroomById = async (id: string): Promise<IResponse<IClassroom>> => {
    try {
        const res = await handleResponse<IClassroom>(api.get(`/classrooms/${id}`));
        return res;
    } catch (error) {
        console.error("Failed to fetch classroom by id:", error);
        throw error;
    }
};

export const createClassroom = async (data: ICreateClassroom): Promise<IResponse<IClassroom>> => {
    try {
        const res = await handleResponse<IClassroom>(api.post("/classrooms", data));
        return res;
    } catch (error) {
        console.error("Failed to create classroom:", error);
        throw error;
    }
};

export const updateClassroom = async (id: string, data: IUpdateClassroom): Promise<IResponse<IClassroom>> => {
    try {
        const res = await handleResponse<IClassroom>(api.put(`/classrooms/${id}`, data));
        return res;
    } catch (error) {
        console.error("Failed to update classroom:", error);
        throw error;
    }
};

export const deleteClassroom = async (id: string): Promise<IResponse<IClassroom>> => {
    try {
        const res = await handleResponse<IClassroom>(api.delete(`/classrooms/${id}`));
        return res;
    } catch (error) {
        console.error("Failed to delete classroom:", error);
        throw error;
    }
};