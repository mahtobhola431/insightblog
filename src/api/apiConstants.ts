export const ApiConstants = {
  AUTH: {
    REGISTER: "/auth/register",
    LOGIN: "/auth/login",
  },
  BLOGS: {
    BASE: "/blogs",
    CREATE: "/blogs/create",
    MY_BLOGS: "/blogs/my",
    SUGGESTIONS: "/blogs/suggest",
    BY_ID: "/blogs",
  },
};

export const BasePath = {
  API_BASE_PATH: process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000/api"
};