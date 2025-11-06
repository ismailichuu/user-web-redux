import { createAsyncThunk } from "@reduxjs/toolkit";
import { loginApi, signupApi } from "../../../../services/user/authServices";

export const signupUser = createAsyncThunk('/auth/signup', async (formData, { rejectWithValue }) => {
    try {

        const data = await signupApi(formData);
        if (!data.success) {
            return rejectWithValue(data.message || 'Signup failed');
        }

        return data;
    } catch (error) {
        return rejectWithValue(error.response?.data?.message || 'Signup failed');
    }
});

export const loginUser = createAsyncThunk('/api/login', async (formData, { rejectWithValue }) => {
    try {
        const data = await loginApi(formData);
        if(!data.success){
            return rejectWithValue(data.message || 'Login failed');
        }
        return data;
    } catch (error) {
        return rejectWithValue(error.response?.data?.message || 'Login failed');
    }
})

