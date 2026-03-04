import { axiosInstance } from './axiosInstance';

export const productsApi = {
  getProducts: async (limit: number = 12, skip: number = 0) => {
    try {
      const response = await axiosInstance.get(`/products?limit=${limit}&skip=${skip}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },
};
