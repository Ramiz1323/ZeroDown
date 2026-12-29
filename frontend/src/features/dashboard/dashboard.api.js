import { httpRequest } from "../../shared/api/httpClient";

export const dashboardApi = {
    probeEndpoint: (path) => httpRequest(path),
}