import Axios from "../config.js"
export const signUpService = (config = {}) =>
    Axios({
        url: "/authentication/register",
        method: "POST",
        ...config,
    });

export const verifyOTPService = (config = {}) =>
    Axios({
        url: "/authentication/verify-otp",
        method: "POST",
        ...config,
    });

export const loginService = (config = {}) =>
    Axios({
        url: "/authentication/login",
        method: "POST",
        ...config,
    });

export const resendOTPService = (config = {}) =>
    Axios({
        url: "/authentication/resend-otp",
        method: "POST",
        ...config,
    });