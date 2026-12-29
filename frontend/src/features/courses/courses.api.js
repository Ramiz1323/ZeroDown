import { httpRequest } from "../../shared/api/httpClient";

export const coursesApi = {
  list: () => httpRequest("/courses"),
  getById: (id) => httpRequest(`/courses/${id}`),
  create: (payload) =>
    httpRequest("/courses", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  remove: (id) =>
    httpRequest(`/courses/${id}`, {
      method: "DELETE",
    }),
  enroll: (courseId) =>
    httpRequest(`/enrollments`, {
      method: "POST",
      body: JSON.stringify({ courseId }),
    }),
};
