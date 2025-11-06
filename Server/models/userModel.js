import { Schema, model } from "mongoose";

const userSchema = Schema({
    name: {
        type: String,
        required: true,
        trim: true,
    },

    email: {
        type: String,
        required: true,
        trim: true,
        unique: true,
    },

    password: {
        type: String,
        requird: true,
    },

    contact: {
        type: String,
        required: false,
    },

    isAdmin: {
        type: Boolean,
        default: false,
    },

    image: {
        type: String,
        required: false,
    }
    
}, {timestamps: true});


const userModel = model('user', userSchema);

export default userModel;