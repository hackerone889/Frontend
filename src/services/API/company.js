import Axios from "../config.js"
export const getCompanyInfoService = (config = {}) =>
    Axios({
        url: "/company/get-company-info",
        method: "GET",
        ...config,
    });

export const updateCompanyInfoService = (config = {}) =>
    Axios({
        url: `/company/${config.data.companyId}`,
        method: "PUT",
        ...config,
    });