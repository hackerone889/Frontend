import Axios from "../config.js"

export const createProgramService = (config = {}) =>
    Axios({
        url: "/program",
        method: "POST",
        ...config,
    });

export const updateProgramService = (config = {}) =>
    Axios({
        url: `/program/${config.data.programId}`,
        method: "put",
        ...config,
    });

export const listService = (config = {}) =>
    Axios({
        url: `/program/list`,
        method: "POST",
        ...config,
    });