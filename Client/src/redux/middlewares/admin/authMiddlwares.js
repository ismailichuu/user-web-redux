import { createAsyncThunk } from "@reduxjs/toolkit";
import { loginApi } from "../../../../services/admin/authServices";

export const loginAdmin = createAsyncThunk(
  '/auth/admin-login',
  async (formData, { rejectWithValue }) => {
    try {
      const data = await loginApi(formData);

      if (!data.success) {
        return rejectWithValue(data.message || 'Invalid credentials');
      }

      return data; 
    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.message ||
        'Login failed. Please try again.';
      return rejectWithValue(message); 
    }
  }
);