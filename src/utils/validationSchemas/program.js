import * as Yup from "yup";

const name = Yup.string()
    .trim()
    .required("Program name is required.")
    .min(3, "Program name must be at least 3 characters long.")
    .max(100, "Program name cannot exceed 100 characters.");

const description = Yup.string()
    .trim()
    .required("Description is required.")
    .min(10, "Description must be at least 10 characters long.");

const type = Yup.string()
    .trim()
    .oneOf(["bbp", "vdp"], "Invalid program type.")
    .required("Program type is required.");

const status = Yup.string()
    .trim()
    .oneOf(["draft", "pending_approval", "active", "paused", "closed"])
    .required("Status is required.");

const visibility = Yup.string()
    .trim()
    .oneOf(["public", "private"], "Invalid visibility option.")
    .required("Visibility is required.");

const minReward = Yup.number()
    .typeError("Minimum reward must be a number.")
    .min(0, "Minimum reward cannot be negative.")
    .required("Minimum reward is required.");

const maxReward = Yup.number()
    .typeError("Maximum reward must be a number.")
    .min(Yup.ref("minReward"), "Maximum reward must be greater than minimum reward.")
    .required("Maximum reward is required.");

const scope = Yup.array()
    .of(Yup.string().trim().required("Scope item cannot be empty."))
    .min(1, "At least one scope item is required.");

const outOfScope = Yup.array()
    .of(Yup.string().trim())
    .nullable();

const rules = Yup.string()
    .trim()
    .required("Program rules are required.")
    .min(10, "Rules must be at least 10 characters long.");

const safeHarborEnabled = Yup.boolean();

export const validationSchemas = {
    createProgram: Yup.object().shape({
        name,
        description,
        type,
        status,
        visibility,
        minReward,
        maxReward,
        scope,
        outOfScope,
        rules,
        safeHarborEnabled,
    }),

    updateProgram: Yup.object().shape({
        name,
        description,
        type,
        status,
        visibility,
        minReward,
        maxReward,
        scope,
        outOfScope,
        rules,
        safeHarborEnabled,
    }),

    updateCompany: Yup.object().shape({
        name: Yup.string().required("Company name is required."),
        jobTitle: Yup.string().required("Job title is required."),
    }),
};


export const programValidateForm = async (formName, data) => {
    const schema = validationSchemas[formName];
    if (!schema) {
        return {};
    }

    try {
        await schema.validate(data, { abortEarly: false });
        return {}
    } catch (validationError) {
        const formattedErrors = {};
        validationError.inner.forEach((err) => {
            formattedErrors[err.path] = err.message;
        });
        return formattedErrors;
    }
};
