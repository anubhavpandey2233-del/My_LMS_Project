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

export const addCartItem = createAsyncThunk(
    'cart/addCart',
    async (data) => {
        console.log(data);

        const fd = new FormData();
        fd.append("course_id", data.course_id);
        fd.append("price", data.price);

        try {
            const response = await axios.post(BASE_URL + 'cart/addCart', fd);

            console.log("Add Cart Response", response);
            return response?.data?.data;

        } catch (error) {
            console.log("Add Cart Error", error);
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
        builder.addCase(addCartItem.fulfilled,(state,action)=>{
            state.cart.push(action.payload)
        })
    }
})

export default cartSlice.reducer