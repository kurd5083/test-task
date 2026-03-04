import { axiosInstance } from './axiosInstance';
type LoginCredentials = {
  username: string;
  password: string;
};
export const loginApi = {
  login: async (credentials: LoginCredentials) => {
    try {
      const response = await axiosInstance.post('/auth/login', {
        username: credentials.username,
        password: credentials.password,
      });

      const data = response.data;

      if (data.accessToken) {
        localStorage.setItem('accessToken', data.accessToken);
      }

      return data;
    } catch (error) {
      throw error;
    }
  },
};
