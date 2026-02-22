import API from "./axios";

export const submitCode = (data) => API.post("/submissions", data);
export const getMySubmissions = (params) => API.get("/submissions", { params });
export const getSubmission = (id) => API.get(`/submissions/${id}`);
