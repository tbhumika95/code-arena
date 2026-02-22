import API from "./axios";

export const getProblems = (params) => API.get("/problems", { params });
export const getProblem = (id) => API.get(`/problems/${id}`);
export const createProblem = (data) => API.post("/problems", data);
export const updateProblem = (id, data) => API.put(`/problems/${id}`, data);
export const deleteProblem = (id) => API.delete(`/problems/${id}`);
