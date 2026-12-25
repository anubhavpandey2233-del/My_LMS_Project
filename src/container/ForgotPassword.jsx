
import React from 'react';
import { Link, useNavigate } from 'react-router';
import { useFormik } from 'formik';
import { object, string } from 'yup';
import { useDispatch, useSelector } from 'react-redux';
import { forgotPassword } from '../redux/slice/auth.slice';
import Spinner from './spinner/Spinner';

function ForgotPassword(props) {

    const dispatch = useDispatch();

    const auth = useSelector((state) => state.user);

    const navigate = useNavigate();

    const formik = useFormik({
        initialValues: {
            email: ''
        },

        validationSchema: object({
            email: string()
                .email("Please enter valid email")
                .required("Please enter email...")
        }),

        onSubmit: async (values, { resetForm }) => {
            try {

                localStorage.setItem("forgotEmail", values.email)

                const response = await dispatch(
                    forgotPassword({ email: values.email })
                );

                console.log("Forgot Password Response:", response);

                navigate('/verifyotp');

                resetForm();

            } catch (error) {
                console.log("Forgot Password Error:", error);
            }
        }
    });

    const {
        handleSubmit,
        handleChange,
        handleBlur,
        values,
        errors,
        touched
    } = formik;

    if (auth.isLoading) {
        return <Spinner />;
    }

    return (
        <main>
            <section className="p-0 d-flex align-items-center position-relative overflow-hidden">
                <div className="container-fluid">
                    <div className="row">

                        <div className="col-12 col-lg-6 d-md-flex align-items-center justify-content-center bg-primary bg-opacity-10 vh-lg-100">
                            <div className="p-3 p-lg-5">
                                <div className="text-center">
                                    <h2 className="fw-bold">Welcome to our largest community</h2>
                                    <p className="mb-0 h6 fw-light">
                                        Let's learn something new today!
                                    </p>
                                </div>

                                <img
                                    src="assets/images/element/02.svg"
                                    className="mt-5"
                                    alt=""
                                />

                                <p className="mt-5 h6 fw-light text-center">
                                    4k+ Students joined us, now it's your turn.
                                </p>
                            </div>
                        </div>

                        <div className="col-12 col-lg-6 d-flex justify-content-center">
                            <div className="row my-5">
                                <div className="col-sm-10 col-xl-12 m-auto">

                                    <span className="mb-0 fs-1">🤔</span>

                                    <h1 className="fs-2">Forgot Password?</h1>

                                    <h5 className="fw-light mb-4">
                                        To receive a password reset link, enter your email address below.
                                    </h5>

                                    <form onSubmit={handleSubmit}>

                                        <div className="mb-4">
                                            <label className="form-label">
                                                Email address *
                                            </label>

                                            <div className="input-group input-group-lg">
                                                <span className="input-group-text bg-light rounded-start border-0 text-secondary px-3">
                                                    <i className="bi bi-envelope-fill" />
                                                </span>

                                                <input
                                                    type="email"
                                                    name="email"
                                                    className="form-control border-0 bg-light rounded-end ps-1"
                                                    placeholder="Enter your email"
                                                    value={values.email}
                                                    onChange={handleChange}
                                                    onBlur={handleBlur}
                                                />
                                            </div>

                                            {errors.email && touched.email && (
                                                <span className="text-danger">
                                                    {errors.email}
                                                </span>
                                            )}
                                        </div>

                                        <div className="d-grid">
                                            <button
                                                type="submit"
                                                className="btn btn-primary"
                                            >
                                                Forgot Password
                                            </button>
                                        </div>

                                    </form>

                                    <div className="mt-4 text-center">
                                        <Link to="/login">
                                            Back to Login
                                        </Link>
                                    </div>

                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>
        </main>
    );
}

export default ForgotPassword;
