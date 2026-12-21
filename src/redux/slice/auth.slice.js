import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { BASE_URL } from "../../utills/url";

const initialState = {
    isLoading: false,
    user: null,
    error: null,
    isLoggedIn: false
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

export const logout = createAsyncThunk(
    'user/logout',
    async () => {
        try {
            const response = await axios.post(BASE_URL + 'user/logout', {}, { withCredentials: true })

            return response?.data?.data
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
                state.user = (action.payload)
            }
        })

        builder.addCase(verifyUserOtp.fulfilled, (state, action) => {
            if (action.payload) {
                state.user = (action.payload)
            }
        })

        builder.addCase(loginUser.fulfilled, (state, action) => {
            if (action.payload) {
                state.user = action.payload
                state.isLoggedIn = true;
  console.log("Login successful", state.isLoggedIn);
            }
        })

        builder.addCase(continueWithGoogle.fulfilled, (state, action) => {
            state.user = action.payload;
            state.isLoggedIn = true;
        })

        builder.addCase(logout.fulfilled, (state, action) => {
            state.user = null;
            state.isLoggedIn = false;
        })

    }
})

export default userSlice.reducer