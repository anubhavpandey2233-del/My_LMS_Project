import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { BASE_URL } from "../../utills/url";
import { setAlert } from "./alert.slice";
import axioxInstance from "../../utills/axiosInstance";

const initialState = {
    isLoading: false,
    user: null,
    error: null,
}


export const registerUser = createAsyncThunk(
    'user/registerUser',
    async (data, { dispatch }) => {

        console.log("data", data);

        try {
            const response = await axioxInstance.post('user/register', data)
            console.log("response", response);

            if (response?.data) {

                dispatch(setAlert({ text: response?.data?.message, variant: "success" }))


                return response?.data?.data
            }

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
            const response = await axioxInstance.post('user/verifyOtp', data)
            console.log("response", response);

            return response?.data
        } catch (error) {
            console.log(error);
        }
    }
)

export const loginUser = createAsyncThunk(
    'user/loginUser',
    async (data, { dispatch, rejectWithValue }) => {

        console.log("data", data);

        try {
            const response = await axioxInstance.post('user/login', data)
            console.log("response", response);

            if (response?.data) {

                dispatch(setAlert({ text: response?.data?.message, variant: "success" }))


                return response?.data?.data
            }


        } catch (error) {
            console.log("errorerrorerror", error?.response?.data?.message);
            dispatch(setAlert({ text: error?.response?.data?.message, variant: "error" }))

            return rejectWithValue(error?.response?.data?.message)

        }
    }
)

export const logout = createAsyncThunk(
    'user/logout',
    async (_, { dispatch }) => {
        try {
            const response = await axioxInstance.post('user/logout',)

            if (response?.data) {

                dispatch(setAlert({ text: response?.data?.message, variant: "success" }))


                return response?.data?.data
            }
        } catch (error) {
            console.log(error);

        }
    }
)



export const verifyUser = createAsyncThunk(
    'user/verifyUser',
    async (_, { rejectWithValue }) => {
        try {
            const response = await axioxInstance.post('user/verifyUser')
            console.log("response", response);

            return response?.data?.data
        } catch (error) {
            console.log(error);
        }
    }
)


export const forgotPassword = createAsyncThunk(
    'user/forgotPassword',
    async (data, { rejectWithValue }) => {
        try {
            const response = await axioxInstance.post('user/forgotPassword',data)
            console.log("response", response);

            return response?.data?.data
        } catch (error) {
            console.log(error);
        }
    }
)

export const changePassword = createAsyncThunk(
    'user/changePassword',
    async (data, { rejectWithValue }) => {
        try {
            const response = await axioxInstance.post('user/changePassword',data)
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

            state.user = action.payload
        })

        builder.addCase(verifyUserOtp.fulfilled, (state, action) => {

            state.user = action.payload

        })

        builder.addCase(loginUser.pending, (state, action) => {

            state.isLoading = true
            state.user = null
            state.error = null


        })

        builder.addCase(loginUser.fulfilled, (state, action) => {

            state.isLoading = false
            state.user = action.payload
            state.error = null
            console.log("Login successful", state.isLoggedIn);

        })

        builder.addCase(loginUser.rejected, (state, action) => {

            state.isLoading = false
            state.user = null
            state.error = action.payload
            console.log("rejected ",);

        })

        builder.addCase(logout.fulfilled, (state, action) => {
            state.user = null;
        })

        builder.addCase(verifyUser.fulfilled, (state, action) => {
            state.user = action.payload
        })
        builder.addCase(forgotPassword.fulfilled, (state, action) => {
            state.isLoading = false;
            state.error = null;
        });

        builder.addCase(changePassword.fulfilled, (state, action) => {
            state.isLoading = false;
            state.user = action.payload
            state.error = null;
        });


    }
})

export default userSlice.reducer