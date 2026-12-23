import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { BASE_URL } from "../../utills/url";
import { setAlert } from "./alert.slice";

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
            const response = await axios.post(BASE_URL + 'user/register', data)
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
    async (data, { dispatch, rejectWithValue }) => {

        console.log("data", data);

        try {
            const response = await axios.post(BASE_URL + 'user/login', data, { withCredentials: true })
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
            const response = await axios.post(BASE_URL + 'user/logout', {}, { withCredentials: true })

            if (response?.data) {

                dispatch(setAlert({ text: response?.data?.message, variant: "success" }))


                return response?.data?.data
            }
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


export const verifyUser = createAsyncThunk(
    'user/verifyUser',
    async (_, { rejectWithValue }) => {
        try {
            const response = await axios.post(BASE_URL + 'user/verifyUser', {}, { withCredentials: true }
            )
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

        builder.addCase(continueWithGoogle.fulfilled, (state, action) => {
            state.user = action.payload;
        })

        builder.addCase(logout.fulfilled, (state, action) => {
            state.user = null;
        })

        builder.addCase(verifyUser.fulfilled, (state, action) => {
            state.user = action.payload;
        });

        builder.addCase(verifyUser.rejected, (state) => {
            state.user = null;
        });

    }
})

export default userSlice.reducer