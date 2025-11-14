import axios from "axios";
import { toast } from "sonner";

const Axios = axios.create({
	baseURL: import.meta.env.VITE_API_URL,
	headers: {
		"Cache-Control": "no-cache",
		"Content-Type": "application/json"
	},
});

const requestHandler = (config) => {
	const token = localStorage.getItem("authToken");
	if (!config.headers.authorization) {
		config.headers.authorization = token ? `Bearer ${token}` : null;
	}
	return Promise.resolve(config);
};

Axios.interceptors.request.use(
	(config) => requestHandler(config),
	(error) => Promise.reject(error)
);

Axios.interceptors.response.use(
	(response) => Promise.resolve(response),
	(error) => errorHandler(error)
);

async function errorHandler(error) {
	if (!error.response) {
		toast.error(error.message || "Network error - something went wrong", {
			id: "network_error",
		});
	}

	if (error.response && error.response.data) {
		if (
			["UNAUTHORIZED"].includes(error.response.data.status) ||
			error.response.status === 401
		) {
			localStorage.removeItem("authToken");
			// Optionally redirect:
			// window.location.href = "/login";
		}
	}

	return Promise.reject(error);
}

export default Axios;
// httpConfig.js