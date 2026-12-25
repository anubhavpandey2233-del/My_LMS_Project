import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import axios from "axios";
import { BASE_URL } from "../../utills/url";

const initialState = {
    isloading: false,
    cart: [],
    error: null
}

export const fetchCart = createAsyncThunk(
    'cart/fetchCart',
    async () => {
        try {
            const response = await axios.get(BASE_URL + 'cart/getAllCart')

            console.log("cart fetch response", response);

            return response?.data?.data

        } catch (error) {
            console.log("Cart Fetch Error", error);

        }
    }
)


export const fetchLoginUserCart = createAsyncThunk(
    'cart/fetchLoginUserCart',
    async (_id) => {
        try {
            const response = await axios.get(`${BASE_URL}cart/getLoginUserCart/${_id}`)

            console.log("fetchLoginUserCart", response);

            return response?.data?.data

        } catch (error) {
            console.log("Cart Fetch Error", error);

        }
    }
)


export const addCartItem = createAsyncThunk(
    'cart/addCart',
    async (data) => {
        console.log(data);


        try {
            const response = await axios.post(BASE_URL + 'cart/addCart', data);

            console.log("Add Cart Response", response);
            return response?.data?.data;

        } catch (error) {
            console.log("Add Cart Error", error);
        }
    }
);

export const deleteCart = createAsyncThunk(
    'cart/deleteCart',
    async ({ cartId, userId }, { rejectWithValue }) => {
        try {
            const response = await axios.delete(
                `${BASE_URL}cart/deleteCart/${cartId}`,
                {
                    data: { user_id: userId }
                }
            );

            console.log("Delete Response:", response.data);

            return response.data.data;

        } catch (error) {
            console.log("Delete Error:", error.response?.data || error.message);
            return rejectWithValue(error.response?.data || error.message);
        }
    }
);



const cartSlice = createSlice({
    name: 'cart',
    initialState,
    extraReducers: (builder) => {
        builder.addCase(fetchCart.fulfilled, (state, action) => {
            state.cart = action.payload
        })
        builder.addCase(fetchLoginUserCart.fulfilled, (state, action) => {
            state.cart = action.payload
        })
        builder.addCase(addCartItem.fulfilled, (state, action) => {
            state.cart.push(action.payload)
        })
        builder.addCase(deleteCart.fulfilled, (state, action) => {
             state.cart = action.payload;
        })
    }
})

export default cartSlice.reducer