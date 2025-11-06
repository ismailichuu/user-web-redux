import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../../../axios/axiosInstance";
import { verify } from "./verifyMiddlware";

export const fetchUserDetails = createAsyncThunk('auth/fetchUser', async (_, { dispatch, rejectWithValue }) => {
  try {
    const res = await axiosInstance.get('/api/user-details')

    return res.data;
  } catch (error) {
    if (error.response?.status === 401) {
      try {
        const newToken = await dispatch(verify()).unwrap();

        const retryRes = await axiosInstance.get('/api/user-details');
        return retryRes.data;
      } catch (verifyError) {
        return rejectWithValue('Token verification failed');
      }
    }

    return rejectWithValue(error.response?.data?.message || 'Failed to fetch user');
  }
})
