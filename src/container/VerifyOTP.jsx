import { useFormik } from 'formik';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { number, object } from 'yup';
import { registerUser, verifyUserOtp } from '../redux/slice/auth.slice';
import { useNavigate } from 'react-router';

function VerifyOTP(props) {

    const dispatch = useDispatch()
    const navigate = useNavigate()

    let userSchema = object({
        otp: number().required("Please enter otp...")
    })

    const auth = useSelector((state) => state.user)
    console.log("authauthauthauth", auth);



    const formik = useFormik({
        initialValues: {
            otp: ''
        },
        validationSchema: userSchema,
        onSubmit: (values, { resetForm }) => {

            console.log(values);

            const useremail = localStorage.getItem("userEmail")
            console.log("email", useremail);

            const forgotEmail = localStorage.getItem("forgotEmail")
            console.log("email", useremail);

            if (auth?.user) {
                dispatch(verifyUserOtp({
                    email: useremail,
                    otp: values.otp
                }))
            } else {
                dispatch(verifyUserOtp({
                    email: forgotEmail,
                    otp: values.otp
                }))
            }

            resetForm()

            if (auth?.user?.isforgot != true) {
                navigate("/login")
            } else {
                navigate("/changepassword")
            }


        },
    });

    const { handleSubmit, touched, handleChange, handleBlur, errors, setValues, setFieldValue, values, setFieldTouched } = formik


    return (
        <main>
            <section className="p-0 d-flex align-items-center position-relative overflow-hidden">
                <div className="container-fluid">
                    <div className="row">
                        {/* left */}
                        <div className="col-12 col-lg-6 d-md-flex align-items-center justify-content-center bg-primary bg-opacity-10 vh-lg-100">
                            <div className="p-3 p-lg-5">
                                {/* Title */}
                                <div className="text-center">
                                    <h2 className="fw-bold">Welcome to our largest community</h2>
                                    <p className="mb-0 h6 fw-light">Let's learn something new today!</p>
                                </div>
                                {/* SVG Image */}
                                <img src="assets/images/element/02.svg" className="mt-5" alt />
                                {/* Info */}
                                <div className="d-sm-flex mt-5 align-items-center justify-content-center">
                                    <ul className="avatar-group mb-2 mb-sm-0">
                                        <li className="avatar avatar-sm"><img className="avatar-img rounded-circle" src="assets/images/avatar/01.jpg" alt="avatar" /></li>
                                        <li className="avatar avatar-sm"><img className="avatar-img rounded-circle" src="assets/images/avatar/02.jpg" alt="avatar" /></li>
                                        <li className="avatar avatar-sm"><img className="avatar-img rounded-circle" src="assets/images/avatar/03.jpg" alt="avatar" /></li>
                                        <li className="avatar avatar-sm"><img className="avatar-img rounded-circle" src="assets/images/avatar/04.jpg" alt="avatar" /></li>
                                    </ul>
                                    {/* Content */}
                                    <p className="mb-0 h6 fw-light ms-0 ms-sm-3">4k+ Students joined us, now it's your turn.</p>
                                </div>
                            </div>
                        </div>
                        {/* Right */}
                        <div className="col-12 col-lg-6 d-flex justify-content-center">
                            <div className="row my-5">
                                <div className="col-sm-10 col-xl-12 m-auto">
                                    {/* Title */}
                                    <span className="mb-0 fs-1">🤔</span>
                                    <h1 className="fs-2">Verify Otp</h1>
                                    <h5 className="fw-light mb-4">To verify your account enter otp </h5>
                                    {/* Form START */}
                                    <form onSubmit={handleSubmit}>
                                        {/* Email */}
                                        <div className="mb-4">
                                            <label htmlFor="exampleInputOtp1" className="form-label">Otp</label>
                                            <div className="input-group input-group-lg">
                                                <span className="input-group-text bg-light rounded-start border-0 text-secondary px-3"><i className="bi bi-envelope-fill" /></span>
                                                <input
                                                    error={errors.otp && touched.otp}
                                                    margin="normal"
                                                    id="name exampleInputotp1"
                                                    name="otp"
                                                    label="Name"
                                                    className="form-control border-0 bg-light rounded-end ps-1"
                                                    placeholder="Enter Otp"
                                                    type="text"
                                                    value={values.otp}
                                                    fullWidth
                                                    onChange={handleChange}
                                                    onBlur={handleBlur}
                                                    variant="standard"
                                                />

                                                <span style={{ color: 'red' }}>{errors.otp && touched.otp ? errors.otp : ''}</span>

                                            </div>
                                        </div>
                                        {/* Button */}
                                        <div className="align-items-center">
                                            <div className="d-grid">
                                                <button className="btn btn-primary mb-0" type="submit"> Submit</button>
                                            </div>
                                        </div>
                                    </form>
                                    {/* Form END */}
                                </div>
                            </div> {/* Row END */}
                        </div>
                    </div> {/* Row END */}
                </div>
            </section>
        </main>

    );
}

export default VerifyOTP;