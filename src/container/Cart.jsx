import React, { useContext, useEffect } from 'react';
import { ThemeContext } from '../context/reducer/ThemeContext';
import { useDispatch, useSelector } from 'react-redux';
import { deleteCart, fetchCart, fetchLoginUserCart } from '../redux/slice/cart.slice';
import { fetchCategory } from '../redux/slice/category.slice';
import { useGetAllCourseQuery } from '../redux/api/course.api';
import { IMAGE_URL } from '../utills/url';
import { useCreateOrderMutation, useVerifyPaymentMutation } from '../redux/api/payment.api';

function Cart(props) {

    const theme = useContext(ThemeContext)
    console.log(theme);

    const cartData = useSelector((state) => state.cart);
    console.log("cartData", cartData);

    const { data: courseData, isError: courseError, isLoading: courseLoading } = useGetAllCourseQuery();
    console.log("courseData", courseData);

    // ------------------------------------------------------------Payment-------------------------------------------------------------

    const [createOrder] = useCreateOrderMutation();
    console.log("createOrder", createOrder);

    const [verifyPayment] = useVerifyPaymentMutation();
    console.log("verifyPayment", verifyPayment);

    const loadScript = (src) => {
        return new Promise((resolve) => {
            const script = document.createElement("script");
            script.src = src;
            script.onload = () => {
                resolve(true);
            };
            script.onerror = () => {
                resolve(false);
            };
            document.body.appendChild(script);
        });
    };

    useEffect(() => {
        loadScript("https://checkout.razorpay.com/v1/checkout.js");
    });

    const handlePayment = async () => {
        try {



            const orderRes = await createOrder({
                amount: total,
                currency: "INR",
                user_id: "6b2493a13b4fe26b5c1c6066"
            });

            console.log("Order Response:", orderRes);

            const order = orderRes.data;


            const options = {
                key: "rzp_test_U1YmG8epvznU4K",
                amount: order.amount,
                currency: order.currency,
                name: "PP Company",
                description: "Course Purchase",
                order_id: order.order_id,

                handler: async function (response) {


                    try {
                        const verifyResponse = await verifyPayment({
                            razorpay_order_id: response.razorpay_order_id,
                            razorpay_payment_id: response.razorpay_payment_id,
                            razorpay_signature: response.razorpay_signature
                        });

                        console.log("Verify Response:", verifyResponse);

                        if (verifyResponse.status === "ok") {
                            alert("Payment Successful!");
                        }

                    } catch (error) {
                        console.log("Verification Error:", error);
                        alert("Payment Verification Failed!");
                    }
                },

                prefill: {
                    name: "Palak PAndey",
                    email: "palak@gmail.com",
                    contact: "9999999999"
                },

                theme: {
                    color: "#F37254"
                }
            };


            const paymentObject = new window.Razorpay(options);

            paymentObject.on("payment.failed", function (response) {
                console.log("Payment Failed:", response.error);
                alert("Payment Failed!");
            });

            paymentObject.open();

        } catch (error) {
            console.log("Payment Error:", error);
            alert("Something went wrong!");
        }
    };


    // ------------------------------------------------------------Payment-------------------------------------------------------------
    const dispatch = useDispatch()

    const user = useSelector((state) => state.user)
    console.log("user...................", user);

    const _id = user?.user?._id
    console.log("idididid....", _id);

    useEffect(() => {
        dispatch(fetchCart())

        if (_id) {
            dispatch(fetchLoginUserCart(_id))
        }

        dispatch(fetchCategory());

    }, [_id, dispatch]);


    const handleDelete = async (cartId) => {
        try {
            await dispatch(deleteCart({
                cartId,
                userId: _id
            }));


        } catch (error) {
            console.log("Delete failed:", error);
        }
    };

    const originalPrice = cartData?.cart?.items?.reduce((accum, i) => (accum + i.price), 0)
    console.log("originalPrice", originalPrice);


    const discount = 0;
    const total = originalPrice - discount

    console.log("originalPrice", originalPrice);


    return (
        <main>
            {/* =======================
Page Banner START */}
            <section className="py-0">
                <div className="container">
                    <div className="row">
                        <div className="col-12">
                            <div className="bg-light p-4 text-center rounded-3">
                                <h1 className="m-0">My cart</h1>
                                {/* Breadcrumb */}
                                <div className="d-flex justify-content-center">
                                    <nav aria-label="breadcrumb">
                                        <ol className="breadcrumb breadcrumb-dots mb-0">
                                            <li className="breadcrumb-item"><a href="#">Home</a></li>
                                            <li className="breadcrumb-item"><a href="#">Courses</a></li>
                                            <li className="breadcrumb-item active" aria-current="page">Cart</li>
                                        </ol>
                                    </nav>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* =======================
Page Banner END */}
            {/* =======================
Page content START */}
            <section className="pt-5">
                <div className="container">
                    <div className="row g-4 g-sm-5">
                        {/* Main content START */}
                        <div className="col-lg-8 mb-4 mb-sm-0">
                            <div className={theme.theme == 'dark' ? `bodyBG card card-body p-4 shadow` : "card card-body p-4 shadow"}>
                                {/* Alert */}
                                <div className="alert alert-danger alert-dismissible d-flex justify-content-between align-items-center fade show py-3 pe-2" role="alert">
                                    <div>
                                        <span className="fs-5 me-1">🔥</span>
                                        These courses are at a limited discount, please checkout within<strong className="text-danger ms-1">2 days and 18 hours</strong>
                                    </div>
                                    <button type="button" className="btn btn-link mb-0 text-end" data-bs-dismiss="alert" aria-label="Close"><i className="bi bi-x-lg text-dark" /></button>
                                </div>
                                <div className="table-responsive border-0 rounded-3">
                                    {/* Table START */}
                                    <table className="table align-middle p-4 mb-0">
                                        {/* Table head */}
                                        {/* Table body START */}
                                        <tbody className="border-top-0">
                                            {/* Table item */}

                                            {
                                                cartData?.cart?.items?.map(v => {

                                                    const course = courseData?.data?.find((v1) => v1._id === v.course_id);
                                                    console.log("Course Image:", course?.course_img);

                                                    return (
                                                        <tr>

                                                            <td>
                                                                <div className="d-lg-flex align-items-center">

                                                                    <div className="w-100px w-md-80px mb-2 mb-md-0">
                                                                        <img src={IMAGE_URL + course?.course_img?.[0]
                                                                        } className="rounded" alt />
                                                                    </div>

                                                                    <h6 className="mb-0 ms-lg-3 mt-2 mt-lg-0">
                                                                        <a href="#">{course?.name}</a>
                                                                    </h6>
                                                                </div>
                                                            </td>

                                                            <td>
                                                                <h5 className="text-success mb-0">${course?.fees}</h5>
                                                            </td>

                                                            <td>

                                                                <button
                                                                    className="btn btn-sm btn-danger-soft px-2 mb-0"
                                                                    onClick={() => handleDelete(v._id)}
                                                                >
                                                                    <i className="fas fa-fw fa-times" />
                                                                </button>

                                                            </td>

                                                        </tr>
                                                    )
                                                })
                                            }
                                        </tbody>
                                    </table>
                                </div>
                                {/* Coupon input and button */}
                                <div className="row g-3 mt-2">
                                    <div className="col-md-6">
                                        <div className="input-group">
                                            <input className="form-control form-control " placeholder="COUPON CODE" />
                                            <button type="button" className="btn btn-primary">Apply coupon</button>
                                        </div>
                                    </div>
                                    {/* Update button */}
                                    <div className="col-md-6 text-md-end">
                                        <button className="btn btn-primary mb-0" disabled>Update cart</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/* Main content END */}
                        {/* Right sidebar START */}
                        <div className="col-lg-4">
                            {/* Card total START */}
                            <div className={theme.theme == 'dark' ? `bodyBG card card-body p-4 shadow` : "card card-body p-4 shadow"}>
                                {/* Title */}
                                <h4 className="mb-3">Cart Total</h4>
                                {/* Price and detail */}
                                <ul className="list-group list-group-borderless mb-2">
                                    <li className="list-group-item px-0 d-flex justify-content-between">
                                        <span className="h6 fw-light mb-0">Original Price</span>
                                        <span className="h6 fw-light mb-0 fw-bold">${originalPrice}</span>
                                    </li>
                                    <li className="list-group-item px-0 d-flex justify-content-between">
                                        <span className="h6 fw-light mb-0">Coupon Discount</span>
                                        <span className="text-danger">-${discount}</span>
                                    </li>
                                    <li className="list-group-item px-0 d-flex justify-content-between">
                                        <span className="h5 mb-0">Total</span>
                                        <span className="h5 mb-0">${total}</span>
                                    </li>
                                </ul>
                                {/* Button */}
                                <div className="d-grid">
                                    <button
                                        type="button"
                                        className="btn btn-lg btn-success"
                                        onClick={handlePayment}
                                        disabled={!cartData?.cart?.items?.length}
                                    >
                                        Proceed to Checkout
                                    </button>
                                </div>
                                {/* Content */}
                                <p className="small mb-0 mt-2 text-center">By completing your purchase, you agree to these <a href="#"><strong>Terms of Service</strong></a></p>
                            </div>
                            {/* Card total END */}
                        </div>
                        {/* Right sidebar END */}
                    </div>{/* Row END */}
                </div>
            </section>
            {/* =======================
Page content END */}
        </main>

    );
}

export default Cart;