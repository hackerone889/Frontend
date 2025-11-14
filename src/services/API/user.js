import Axios from "../config.js"
export const profileMeService = (config = {}) =>
    Axios({
        url: "/user/profile-me",
        method: "GET",
        ...config,
    });