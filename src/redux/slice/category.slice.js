import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { BASE_URL } from "../../utills/url"
import axioxInstance from "../../utills/axiosInstance";
// import axios from "axios"

const initialState = {
    isLoading: false,
    category: [],
    error: null
}

export const fetchCategory = createAsyncThunk(
    'category/fetchCategory',
    async (_, { rejectWithValue }) => {
        try {
            // const response = await axios.get(
            //     BASE_URL + 'category/getAllCategory'
            // );

            const response = await axioxInstance.get(
               'category/getAllCategory'
            );

            console.log("Category Response:", response.data);

            return response.data.data;

        } catch (error) {
            console.log("Category API Error:", error.response?.data || error.message);

            return rejectWithValue(
                error.response?.data?.message || error.message
            );
        }
    }
);

export const deleteCategory = createAsyncThunk(
    'category/deleteCategory',
    async (data) => {

        console.log(data);

        try {

            // const response = await axios.delete(`${BASE_URL}category/deleteCategory/${data._id}`)
            const response = await axioxInstance.delete(`category/deleteCategory/${data._id}`)

            // const response = await fetch(`${BASE_URL}category/deleteCategory/${data._id}`, {
            //     method: "DELETE"
            // })
            // const delData = await response.json()

            return response.data.data._id
        } catch (error) {
            console.log(error);

        }


    }
)

export const addCategory = createAsyncThunk(
    'category/addCategory',
    async (data) => {
        console.log(data);

        const formData = new FormData()
        formData.append("name", data.name)
        formData.append("category_id", data.category_id)
        formData.append("description", data.description)


        for (let i = 0; i < data?.category_img?.length; i++) {
            formData.append("category_img", data?.category_img[i])

            console.log("data?.category_img[i]data?.category_img[i]data?.category_img[i]", data?.category_img[i]);

        }

        console.log("data.category_imgdata.category_imgdata.category_img", data.category_img);


        try {

            // const response = await axios.post(BASE_URL + 'category/postCategory', formData)
             const response = await axioxInstance.post('category/postCategory', formData)

            // const response = await fetch(BASE_URL + 'category/postCategory', {
            //     method: "POST",
            //     body: formData,

            // })
            // const addData = await response.json()
            // return addData.data

            return response?.data?.data
        } catch (error) {
            console.log(error);
        }


    }
)

export const updateCategory = createAsyncThunk(
    'category/updateCategory',
    async (data) => {

        console.log("datadatadata", data);
        console.log("category_img", data?.category_img);

        try {

            const formData = new FormData()
            formData.append("name", data.name)
            formData.append("parent_category_id", data.parent_category_id)
            formData.append("description", data.description)
            formData.append("category_img", data?.category_img)


            const response = await axioxInstance.put(`category/updateCategory/${data._id}`, formData)

            return response.data

        } catch (error) {
            console.log(error);
        }
    }
)



export const searchCategory = createAsyncThunk(
    'category/searchCategory',
    async (data) => {

        const response = await axioxInstance(`category/searchbyname/${data}`)

        // const response = await fetch(`${BASE_URL}category/searchbyname/${data}`)

        // const searchData = await response.json()

        // console.log(searchData);

        return response.data
    }
)

const categorySlice = createSlice({
    name: 'category',
    initialState,
    extraReducers: (builder) => {

        builder
            .addCase(fetchCategory.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })

            .addCase(fetchCategory.fulfilled, (state, action) => {
                state.isLoading = false;
                state.category = action.payload || [];
            })

            .addCase(fetchCategory.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload || action.error.message;
                state.category = [];
            })

            .addCase(deleteCategory.fulfilled, (state, action) => {
                state.category = state.category.filter(
                    (v) => v._id !== action.payload
                );
            })

            .addCase(addCategory.fulfilled, (state, action) => {
                if (action.payload) {
                    state.category.push(action.payload);
                }
            })

            .addCase(updateCategory.fulfilled, (state, action) => {
                const index = state.category.findIndex(
                    (v) => v._id === action.payload?._id
                );

                if (index !== -1) {
                    state.category[index] = action.payload;
                }
            })

            .addCase(searchCategory.fulfilled, (state, action) => {
                state.category = action.payload?.data || [];
            });
    }
})

export default categorySlice.reducer;