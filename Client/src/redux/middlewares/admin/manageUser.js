import { createAsyncThunk } from "@reduxjs/toolkit";
import {
    addUserApi,
    deleteUserApi,
    editUserApi,
    fetchUsersApi
} from "../../../../services/admin/manageUsers";
import { verify } from "./verifyMiddlware";

export const fetchUsers = createAsyncThunk('auth/fetchUsers', async (options, { rejectWithValue, dispatch }) => {
    const controller = new AbortController();

    const timeOut = setTimeout(() => {
        controller.abort();
        console.warn('⏳ Request aborted due to timeout!');
    }, 6000);
    try {

        const data = await fetchUsersApi(options, controller);

        if (!data.success) {
            return rejectWithValue(data.message || 'Invalid credentials');
        }

        return data;
    } catch (error) {
        if (error.response.status === 401) {
            try {

                await dispatch(verify()).unwrap();
                const retryRes = await fetchUsersApi(options, controller);

                if (!retryRes.success) {
                    return rejectWithValue(retryRes.message || 'Invalid credentials');
                }

                return retryRes;
            } catch (error) {
                console.log(error);
                return rejectWithValue('verify token error');
            }
        }
        const message = error.response?.data?.message ||
            error.message ||
            'fetch users failed';
        return rejectWithValue(message);
    } finally {
    clearTimeout(timeOut);
  }
})

export const addUser = createAsyncThunk('/api/add-user', async (formData, { dispatch, rejectWithValue }) => {
    try {
        const data = await addUserApi(formData);

        if (!data.success) {
            return rejectWithValue(data.message || 'Invalid token');
        }

        return data;
    } catch (error) {
        if (error.response.status === 401) {
            try {

                await dispatch(verify()).unwrap();
                const retryRes = await addUserApi(formData);

                if (!retryRes.success) {
                    return rejectWithValue(retryRes.message || 'Invalid credentials');
                }

                return retryRes;
            } catch (error) {
                console.log(error);
                return rejectWithValue('verify token error');
            }
        }
        let message = error.response?.data?.message || 'addUser failed';
        return rejectWithValue(message);
    }
})

export const deleteUser = createAsyncThunk('/api/user-delete', async (id, { dispatch, rejectWithValue }) => {
    try {
        const data = await deleteUserApi(id);

        if (!data.success) {
            return rejectWithValue(data.message || 'delete user failed');
        }

        return data;
    } catch (error) {
        if (error.response?.status === 401) {
            try {

                await dispatch(verify()).unwrap();
                const retryRes = await deleteUserApi(id);

                if (!retryRes.success) {
                    return rejectWithValue(retryRes.message || 'Invalid credentials');
                }

                return retryRes;
            } catch (error) {
                console.log(error);
                return rejectWithValue('verify token error');
            }
        }
        const message = error.response?.data?.message || error.response?.message || 'delete user failed';
        return rejectWithValue(message);
    }
})

export const editUser = createAsyncThunk('/api/edit-user', async (formData, { rejectWithValue, dispatch }) => {
    try {
        const data = await editUserApi(formData);

        if (!data.success) {
            return rejectWithValue(data.message || 'delete user failed');
        }

        return data;
    } catch (error) {
        if (error.response?.status === 401) {
            try {

                await dispatch(verify()).unwrap();
                const retryRes = await editUserApi(formData);

                if (!retryRes.success) {
                    return rejectWithValue(retryRes.message || 'Invalid credentials');
                }

                return retryRes;
            } catch (error) {
                console.log(error);
                return rejectWithValue('verify token error');
            }
        }
        const message = error.response?.data?.message || error.response?.message || 'delete user failed';
        return rejectWithValue(message);
    }
})
