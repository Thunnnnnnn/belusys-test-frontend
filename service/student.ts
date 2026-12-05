import { handleResponse } from "../utils/handleResponse";
import api from "./api";
import type { IResponse } from "../model/response";
import type { IStudent, ICreateStudent, IUpdateStudent } from "../model/student";

interface ClassroomPage {
    data: IStudent[];
    total: number;
}

export const getStudents = async (searchText: string, page: number, limit: number): Promise<IResponse<ClassroomPage>> => {
    try {
        const res = await handleResponse<ClassroomPage>(api.get("/students", {
            params: { search: searchText, page, limit },
        }));
        return res;
    } catch (error) {
        console.error("Failed to fetch students:", error);
        throw error;
    }
};

export const getStudentById = async (id: string): Promise<IResponse<IStudent>> => {
    try {
        const res = await handleResponse<IStudent>(api.get(`/students/${id}`));
        return res;
    } catch (error) {
        console.error("Failed to fetch student by id:", error);
        throw error;
    }
};

export const createStudent = async (data: ICreateStudent): Promise<IResponse<IStudent>> => {
    try {
        const res = await handleResponse<IStudent>(api.post("/students", data));
        return res;
    } catch (error) {
        console.error("Failed to create student:", error);
        throw error;
    }
};

export const updateStudent = async (id: string, data: IUpdateStudent): Promise<IResponse<IStudent>> => {
    try {
        const res = await handleResponse<IStudent>(api.put(`/students/${id}`, data));
        return res;
    } catch (error) {
        console.error("Failed to update student:", error);
        throw error;
    }
};

export const deleteStudent = async (id: string): Promise<IResponse<IStudent>> => {
    try {
        const res = await handleResponse<IStudent>(api.delete(`/students/${id}`));
        return res;
    } catch (error) {
        console.error("Failed to delete student:", error);
        throw error;
    }
};