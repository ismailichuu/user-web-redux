import { createAsyncThunk } from "@reduxjs/toolkit";
import verifyToken from "../../../../services/admin/verifyToken";

export const verify = createAsyncThunk('api/refresh',async (_, {rejectWithValue}) => {
    try {
        const res = await verifyToken();
        const newToken = res.data?.accessToken;
        localStorage.setItem('accessTokenAdmin', newToken);

        return newToken;

    } catch (error) {
        const message = error.response?.data?.message || 'token verification failed'; 
        return rejectWithValue(message);
    }
})
    
