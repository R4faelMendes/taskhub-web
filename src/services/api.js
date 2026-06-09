import axios from "axios";

const api = axios.create({
    baseURL: "http://10.89.240.40:5000/api/v1",
    headers: {
        Accept: "application/json",
    },
});

api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("token");
        if (token) {
            config.headers.Authorization = token;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response && error.response.status === 401) {
            localStorage.removeItem("token");
            window.location.href = "/";
        }
        return Promise.reject(error);
    }
);

const sheets = {
    postLogin: (user) => api.post("/login", user),
    postUser: (user) => api.post("/user", user),
    getUser: () => api.get("/user"),
    
};

export default sheets;