import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { BASE_URL } from "../../utills/url";

const initialState = {
    isLoading: false,
    user: null,
    error: null
}


export const registerUser = createAsyncThunk(
    'user/registerUser',
    async (data) => {

        console.log("data", data);

        try {
            const response = await axios.post(BASE_URL + 'user/register', data)
            console.log("response", response);

            return response?.data
        } catch (error) {
            console.log(error);
        }
    }
)

export const verifyUserOtp = createAsyncThunk(
    'user/verifyUserOtp',
    async (data) => {

        console.log("data", data);

        try {
            const response = await axios.post(BASE_URL + 'user/verifyOtp', data)
            console.log("response", response);

            return response?.data
        } catch (error) {
            console.log(error);
        }
    }
)

export const loginUser = createAsyncThunk(
    'user/loginUser',
    async (data) => {

        console.log("data", data);

        try {
            const response = await axios.post(BASE_URL + 'user/login', data, { withCredentials: true })
            console.log("response", response);

            return response?.data
        } catch (error) {
            console.log(error);
        }
    }
)

export const continueWithGoogle = createAsyncThunk(
    'user/continueWithGoogle',
    async () => {
        try {
            const response = await axios.get(BASE_URL + 'user/auth/google')
            console.log("response", response);

            return response?.data?.data
        } catch (error) {
            console.log(error);
        }
    }

)

const userSlice = createSlice({
    name: 'user',
    initialState,
    extraReducers: (builder) => {
        builder.addCase(registerUser.fulfilled, (state, action) => {
            if (action.payload) {
                state.user.push(action.payload)
            }
        })

        builder.addCase(verifyUserOtp.fulfilled, (state, action) => {
            if (action.payload) {
                state.user.push(action.payload)
            }
        })

        builder.addCase(loginUser.fulfilled, (state, action) => {
            if (action.payload) {
                state.user.push(action.payload)
            }
        })

        builder.addCase(continueWithGoogle.fulfilled, (state, action) => {
            state.section = action.payload
        })

    }
})

export default userSlice.reducer