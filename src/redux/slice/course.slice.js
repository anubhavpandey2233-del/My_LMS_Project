
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { BASE_URL } from "../../utills/url";

const initialState = {
    isLoading: false,
    course: [],
    error: null
};

// GET ALL COURSES
export const fetchCourses = createAsyncThunk(
    'course/fetchCourses',
    async (_, { rejectWithValue }) => {
        try {
            const response = await axios.get(
                BASE_URL + 'course/getAllCourse'
            );

            return response.data.data || [];

        } catch (error) {
            console.log("Course API Error:", error.response?.data || error.message);

           
        }
    }
);

// DELETE COURSE
export const deleteCourse = createAsyncThunk(
    'course/deleteCourse',
    async (data, { rejectWithValue }) => {
        try {
            const response = await axios.delete(
                `${BASE_URL}course/deleteCourse/${data._id}`
            );

            return response.data.data._id;

        } catch (error) {
            console.log("Delete Course Error:", error.response?.data || error.message);
        }
    }
);

// ADD COURSE
export const addCourse = createAsyncThunk(
    'course/addCourse',
    async (data, { rejectWithValue }) => {
        try {
            const fd = new FormData();

            fd.append("category_id", data.category_id);
            fd.append("name", data.name);
            fd.append("description", data.description);
            fd.append("fees", data.fees);
            fd.append("level", data.level);
            fd.append("language", data.language);

            for (let i = 0; i < data.course_img?.length; i++) {
                fd.append("course_img", data.course_img[i]);
            }

            const response = await axios.post(
                BASE_URL + 'course/postCourse',
                fd
            );

            return response.data.data;

        } catch (error) {
            console.log("Add Course Error:", error.response?.data || error.message);
        }
    }
);

// SEARCH COURSE
export const searchCourse = createAsyncThunk(
    'course/searchByName',
    async (data, { rejectWithValue }) => {
        try {
            const response = await axios.get(
                `${BASE_URL}course/getCourseByName/${data}`
            );

            return response.data.data || [];

        } catch (error) {
            console.log("Search Course Error:", error.response?.data || error.message);
        }
    }
);

// UPDATE COURSE
export const updateCourse = createAsyncThunk(
    'course/updateCourse',
    async (data, { rejectWithValue }) => {
        try {
            const fd = new FormData();

            fd.append("category_id", data.category_id);
            fd.append("name", data.name);
            fd.append("description", data.description);
            fd.append("fees", data.fees);
            fd.append("level", data.level);
            fd.append("language", data.language);

            for (let i = 0; i < data.course_img?.length; i++) {
                fd.append("course_img", data.course_img[i]);
            }

            const response = await axios.put(
                `${BASE_URL}course/updateCourse/${data._id}`,
                fd
            );

            return response.data.data;

        } catch (error) {
            console.log("Update Course Error:", error.response?.data || error.message);
            return rejectWithValue(error.response?.data?.message || error.message);
        }
    }
);

const courseSlice = createSlice({
    name: 'course',
    initialState,

    extraReducers: (builder) => {

        builder
            .addCase(fetchCourses.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(fetchCourses.fulfilled, (state, action) => {
                state.isLoading = false;
                state.course = action.payload || [];
            })
            .addCase(fetchCourses.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload || action.error.message;
                state.course = [];
            })

           
            .addCase(deleteCourse.fulfilled, (state, action) => {
                state.course = state.course.filter(
                    (v) => v._id !== action.payload
                );
            })

           
            .addCase(addCourse.fulfilled, (state, action) => {
                if (action.payload) {
                    state.course.push(action.payload);
                }
            })

            
            .addCase(searchCourse.fulfilled, (state, action) => {
                state.course = action.payload || [];
            })

            
            .addCase(updateCourse.fulfilled, (state, action) => {
                if (action.payload) {
                    const index = state.course.findIndex(
                        (v) => v._id === action.payload._id
                    );

                    if (index !== -1) {
                        state.course[index] = action.payload;
                    }
                }
            });
    }
});

export default courseSlice.reducer;
