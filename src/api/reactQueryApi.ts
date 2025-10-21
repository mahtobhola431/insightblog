import { useMutation, useQuery, UseMutationResult, UseQueryResult } from "@tanstack/react-query";
import axios from "axios";
import { BasePath, ApiConstants } from "./apiConstants";

const axiosInstance = axios.create({
  baseURL: BasePath.API_BASE_PATH,
  headers: {
    "Content-Type": "application/json",
    deviceIdentifier: "web-client",
  },
});

// Add token to axios instance automatically
axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle response errors
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const saveAuthData = (data: any) => {
  if (data?.token) {
    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user || {}));
  }
};

export const getStoredUser = () => {
  if (typeof window !== 'undefined') {
    const user = localStorage.getItem("user");
    return user ? JSON.parse(user) : null;
  }
  return null;
};

export const getToken = () => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem("token");
  }
  return null;
};

// Types
export interface Blog {
  _id: string;
  title: string;
  excerpt: string;
  body: string;
  tags: string[];
  coverImage?: string;
  author: string;
  status: "draft" | "published";
  readingTimeMin: number;
  createdAt: string;
  updatedAt: string;
}

export interface BlogPayload {
  title: string;
  body: string;
  tags: string[];
  status: "draft" | "published";
  coverImage?: string;
}

export interface AISuggestions {
  titles: string[];
  excerpt: string;
  tags: string[];
  note?: string;
  fallback?: boolean;
}

// AUTH API
export const registerUser = async (userData: any) => {
  const { data } = await axiosInstance.post(ApiConstants.AUTH.REGISTER, userData);
  return data;
};

export const loginUser = async (userData: any) => {
  const { data } = await axiosInstance.post(ApiConstants.AUTH.LOGIN, userData);
  return data;
};

export const useRegisterUser = (): UseMutationResult<any, Error, any> =>
  useMutation({
    mutationFn: registerUser,
    onSuccess: (data) => {
      console.log("Registered successfully:", data);
      saveAuthData(data);
    },
    onError: (error: any) =>
      console.error("❌ Registration failed:", error.response?.data || error.message),
  });

export const useLoginUser = (): UseMutationResult<any, Error, any> =>
  useMutation({
    mutationFn: loginUser,
    onSuccess: (data) => {
      console.log("✅ Logged in successfully:", data);
      saveAuthData(data);
    },
    onError: (error: any) =>
      console.error("❌ Login failed:", error.response?.data || error.message),
  });

export const logoutUser = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
};

// BLOG API
export const createBlog = async (blogData: BlogPayload): Promise<Blog> => {
  const { data } = await axiosInstance.post(ApiConstants.BLOGS.CREATE, blogData);
  return data;
};

export const getMyBlogs = async (): Promise<Blog[]> => {
  const { data } = await axiosInstance.get(ApiConstants.BLOGS.MY_BLOGS);
  return data;
};

export const generateSuggestions = async (body: string): Promise<AISuggestions> => {
  const { data } = await axiosInstance.post(ApiConstants.BLOGS.SUGGESTIONS, { body });
  return data;
};

export const getBlogById = async (id: string): Promise<Blog> => {
  const { data } = await axiosInstance.get(`${ApiConstants.BLOGS.BASE}/${id}`);
  return data;
};

export const updateBlog = async ({ id, blogData }: { id: string; blogData: Partial<BlogPayload> }): Promise<Blog> => {
  const { data } = await axiosInstance.put(`${ApiConstants.BLOGS.BASE}/${id}`, blogData);
  return data;
};

export const deleteBlog = async (id: string): Promise<{ message: string }> => {
  const { data } = await axiosInstance.delete(`${ApiConstants.BLOGS.BASE}/${id}`);
  return data;
};

// React Query Hooks for Blogs
export const useCreateBlog = (): UseMutationResult<Blog, Error, BlogPayload> =>
  useMutation({
    mutationFn: createBlog,
    onSuccess: (data) => {
      console.log("✅ Blog created successfully:", data);
    },
    onError: (error: any) =>
      console.error("❌ Blog creation failed:", error.response?.data || error.message),
  });

export const useGetMyBlogs = (): UseQueryResult<Blog[], Error> =>
  useQuery({
    queryKey: ["myBlogs"],
    queryFn: getMyBlogs,
    enabled: !!getToken(),
  });

export const useGenerateSuggestions = (): UseMutationResult<AISuggestions, Error, string> =>
  useMutation({
    mutationFn: generateSuggestions,
    onError: (error: any) =>
      console.error("❌ Suggestions failed:", error.response?.data || error.message),
  });

export const useGetBlogById = (id: string) =>
  useQuery({
    queryKey: ["blog", id],
    queryFn: () => getBlogById(id),
    enabled: !!id && !!getToken(),
  });

export const useUpdateBlog = (): UseMutationResult<Blog, Error, { id: string; blogData: Partial<BlogPayload> }> =>
  useMutation({
    mutationFn: updateBlog,
    onError: (error: any) =>
      console.error("❌ Blog update failed:", error.response?.data || error.message),
  });

export const useDeleteBlog = (): UseMutationResult<{ message: string }, Error, string> =>
  useMutation({
    mutationFn: deleteBlog,
    onError: (error: any) =>
      console.error("❌ Blog deletion failed:", error.response?.data || error.message),
  });