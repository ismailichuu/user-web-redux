import { createSlice } from "@reduxjs/toolkit";
import { loginAdmin } from "../middlewares/admin/authMiddlwares";
import { toast } from "react-toastify";
import { addUser, deleteUser, fetchUsers } from "../middlewares/admin/manageUser";
import { verify } from "../middlewares/admin/verifyMiddlware";

const token = localStorage.getItem('accessTokenAdmin');

const authAdminSlice = createSlice({
    name: 'authAdmin',
    initialState: {
        users: [],
        isAuthenticated: !!token,
        accessToken: null,
        error: null,
        loading: false
    },

    reducers: {
        logout: (state) => {
            state.isAuthenticated = false;
            state.users = null;
            state.accessToken = null;
            localStorage.removeItem('accessTokenAdmin');
        }
    },

    extraReducers: (builder) => {
        builder.addCase(loginAdmin.pending, (state) => {
            state.loading = true;
        })
            .addCase(loginAdmin.fulfilled, (state, action) => {
                toast.success(action.payload?.message);
                state.users = action.payload?.users;
                state.isAuthenticated = true;
                state.accessToken = action.payload?.accessToken;
                localStorage.setItem('accessTokenAdmin', action.payload?.accessToken);
                state.error = null;
                state.loading = false;
            })
            .addCase(loginAdmin.rejected, (state, action) => {
                toast.error(action.payload);
                state.loading = false;
                state.error = action.payload;
            })

            //fetchusers in home
            .addCase(fetchUsers.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchUsers.fulfilled, (state, action) => {
                state.users = action.payload?.users; 
                state.error = null;
                state.loading = false;
                state.totalPages = action.payload.totalPages;
                state.currentPage = action.payload.currentPage;
                state.totalUsers = action.payload.totalUsers;
            })
            .addCase(fetchUsers.rejected, (state, action) => {
                state.error = action.payload;
                state.loading = false;
            })

            //verifymiddlware
            .addCase(verify.rejected, (state) => {
                state.isAuthenticated = false;
                state.accessToken = null;
                state.users = null;
            })

            //addUser middlware
            .addCase(addUser.pending, (state) => {
                state.loading = true;
            })
            .addCase(addUser.fulfilled, (state, action) => {
                console.log(action.payload)
                toast.success(action.payload?.message);
                state.users = action.payload?.users;
                state.error = null;
                state.loading = false;
            })
            .addCase(addUser.rejected, (state, action) => {
                toast.error(action.payload);
                console.log(action.payload);
                state.loading = false;
                state.error = action.payload;
            })

            //deleteUser
            .addCase(deleteUser.pending, (state) => {
                state.loading = true;
            })
            .addCase(deleteUser.fulfilled, (state, action) => {
                toast.success(action.payload?.message);
                state.users = action.payload?.users;
                state.error = null;
                state.loading = false;
            })
            .addCase(deleteUser.rejected, (state, action) => {
                toast.error(action.payload);
                state.error = action.payload;
                state.loading = false;
            })
    }
});

export const { logout } = authAdminSlice.actions;

export default authAdminSlice.reducer;