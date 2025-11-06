import { configureStore } from "@reduxjs/toolkit";
import auth from './slices/authSlice';
import authAdmin from './slices/authAdminSlice';

const store = configureStore({
    reducer: {
        auth,
        authAdmin
    }
})

export default store;