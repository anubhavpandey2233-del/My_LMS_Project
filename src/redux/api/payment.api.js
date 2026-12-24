
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { BASE_URL } from "../../utills/url";

export const paymentApi = createApi({
    reducerPath: "paymentApi",

    baseQuery: fetchBaseQuery({  baseUrl: BASE_URL   }),

    endpoints: (builder) => ({

        createOrder: builder.mutation({
            query: (data) => ({
                url: "/payment/createOrder",
                method: "POST",
                body: data
            })
        }),

        verifyPayment: builder.mutation({
            query: (data) => ({
                url: "/payment/verifyPayment",
                method: "POST",
                body: data
            })
        })

    })
});

export const {
    useCreateOrderMutation,
    useVerifyPaymentMutation
} = paymentApi;
