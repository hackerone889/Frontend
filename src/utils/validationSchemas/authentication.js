import * as Yup from "yup";

const email = Yup.string()
    .trim()
    .email("Please enter a valid email address.")
    .required("Email is required.");

const firstName = Yup.string()
    .trim()
    .matches(/^[A-Za-z\s]+$/, "First name can only contain letters.")
    .min(3, "First name must be at least 3 characters long.")
    .required("First name is required.");

const lastName = Yup.string()
    .trim()
    .matches(/^[A-Za-z\s]+$/, "Last name can only contain letters.")
    .min(3, "Last name must be at least 3 characters long.")
    .required("Last name is required.");

const companyName = Yup.string()
    .trim()
    .required("Company name is required.");

const jobTitle = Yup.string()
    .trim()
    .required("Job title is required.");

const country = Yup.string()
    .trim()
    .required("Country is required.");

const contactNumber = Yup.string()
    .trim()
    .matches(/^[0-9]+$/, "Contact number must contain only digits.")
    .min(7, "Contact number must be at least 7 digits.")
    .max(15, "Contact number cannot exceed 15 digits.")
    .nullable()


export const validationSchemas = {

    companySignup: Yup.object().shape({
        firstName,
        lastName,
        email,
        companyName,
        jobTitle,
        country,
        contactNumber
    }),

    researcherSignup: Yup.object().shape({
        firstName,
        lastName,
        email,
    }),

    login: Yup.object().shape({
        email
    }),

    verifyOtp: Yup.object().shape({
        otp: Yup.string()
            .required("OTP is required.")
            .length(6, "OTP must be 6 digits."),
    }),
};

export const authenticationValidateForm = async (formName, data) => {
    const schema = validationSchemas[formName];
    if (!schema) {
        return {};
    }

    try {
        await schema.validate(data, { abortEarly: false });
        return {}; // no errors
    } catch (validationError) {
        const formattedErrors = {};
        validationError.inner.forEach((err) => {
            formattedErrors[err.path] = err.message;
        });
        return formattedErrors;
    }
};
