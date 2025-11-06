import { createSlice } from "@reduxjs/toolkit";
import { toast } from "react-toastify";
import { fetchUserDetails } from "../middlewares/user/fetchUserMiddlwares";
import { verify } from "../middlewares/user/verifyMiddlware";
import { loginUser, signupUser } from "../middlewares/user/authMiddlwares";

const token = localStorage.getItem('accessToken');

const authSlice = createSlice({
    name: 'auth',
    initialState: {
        user: null,
        accessToken: token || null,
        loading: false,
        error: null,
        isAuthenticated: !!token
    },

    reducers: {
        logout: (state) => {
            state.user = null;
            state.token = null;
            state.isAuthenticated = false;
            localStorage.removeItem('accessToken');
        },

        setData: (state, action) => {
            state.user = action.payload;
        }
    },

    extraReducers: (builder) => {
        //register or signup
        builder.addCase(signupUser.pending, (state) => {
            state.loading = true;
            state.error = null;
        })
            .addCase(signupUser.fulfilled, (state, action) => {
                toast.success(action.payload?.message);
                state.user = action.payload?.user;
                state.accessToken = action.payload?.accessToken;
                state.isAuthenticated = true;
                localStorage.setItem('accessToken', action.payload?.accessToken);
                state.loading = false;
            })
            .addCase(signupUser.rejected, (state, action) => {
                toast.error(action.payload);
                state.error = action.payload;
                state.loading = false;
            })

            //login 
            .addCase(loginUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(loginUser.fulfilled, (state, action) => {
                toast.success(action.payload?.message);
                state.user = action.payload?.user;
                state.accessToken = action.payload?.accessToken;
                state.isAuthenticated = true;
                localStorage.setItem('accessToken', action.payload?.accessToken);
                state.loading = false;
            })
            .addCase(loginUser.rejected, (state, action) => {
                toast.error(action.payload);
                state.error(action.payload);
                state.loading = false;
            })


            .addCase(verify.fulfilled, (state, action) => {
                state.token = action.payload.accessToken;
                state.error = null;
            })
            .addCase(verify.rejected, (state) => {
                state.accessToken = null;
                localStorage.removeItem('accessToken');
                state.isAuthenticated = false;
            })

            .addCase(fetchUserDetails.fulfilled, (state, action) => {
                state.user = action.payload?.user;
            })

    }
});

export const { logout, setData } = authSlice.actions;

export default authSlice.reducer;