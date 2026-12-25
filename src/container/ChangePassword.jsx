
import { useFormik } from 'formik';
import React from 'react';
import { object, string } from 'yup';
import { BASE_URL } from '../utills/url';
import { changePassword } from '../redux/slice/auth.slice';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router';

function ChangePassword(props) {

    const dispatch = useDispatchh()
    const navigate = useNavigate()

    let userSchema = object({
        newpassword: string().required("Please enter email..."),
        cpassword: string().required("Please enter password...")
    })

    const formik = useFormik({
        initialValues: {
            newpassword: '',
            cpassword: ''
        },
        validationSchema: userSchema,
        onSubmit: (values, { resetForm }) => {
            console.log(values);


            dispatch(changePassword(values));
            resetForm()

            navigate("/login")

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
                                    {/* Avatar group */}
                                    <ul className="avatar-group mb-2 mb-sm-0">
                                        <li className="avatar avatar-sm">
                                            <img className="avatar-img rounded-circle" src="assets/images/avatar/01.jpg" alt="avatar" />
                                        </li>
                                        <li className="avatar avatar-sm">
                                            <img className="avatar-img rounded-circle" src="assets/images/avatar/02.jpg" alt="avatar" />
                                        </li>
                                        <li className="avatar avatar-sm">
                                            <img className="avatar-img rounded-circle" src="assets/images/avatar/03.jpg" alt="avatar" />
                                        </li>
                                        <li className="avatar avatar-sm">
                                            <img className="avatar-img rounded-circle" src="assets/images/avatar/04.jpg" alt="avatar" />
                                        </li>
                                    </ul>
                                    {/* Content */}
                                    <p className="mb-0 h6 fw-light ms-0 ms-sm-3">4k+ Students joined us, now it's your turn.</p>
                                </div>
                            </div>
                        </div>
                        {/* Right */}
                        <div className="col-12 col-lg-6 m-auto">
                            <div className="row my-5">
                                <div className="col-sm-10 col-xl-8 m-auto">
                                    {/* Title */}
                                    <span className="mb-0 fs-1">👋</span>
                                    <h1 className="fs-2">New Password!</h1>
                                    <p className="lead mb-4">Nice to see you! Please log in with your account.</p>
                                    {/* Form START */}

                                    {
                                        <h6 style={{ color: 'red' }}> {auth.error ? 'Please enter correct email or password' : ''}</h6>
                                    }

                                    <form onSubmit={handleSubmit}>
                                        {/* Email */}
                                        <div className="mb-4">
                                            <label htmlFor="exampleInputPass1" className="form-label">New Password*</label>
                                            <div className="input-group input-group-lg">
                                                <span className="input-group-text bg-light rounded-start border-0 text-secondary px-3"><i className="bi bi-envelope-fill" /></span>

                                                <input
                                                    error={errors.newpassword && touched.newpassword}
                                                    margin="normal"
                                                    type="newpassword"
                                                    className="form-control border-0 bg-light rounded-end ps-1"
                                                    placeholder="E-mail"
                                                    id="name exampleInputPass1"
                                                    name="newpassword"
                                                    label="newpassword"
                                                    value={values.newpassword}
                                                    fullWidth
                                                    onChange={handleChange}
                                                    onBlur={handleBlur}
                                                    variant="standard"

                                                />
                                                <span style={{ color: 'red' }}>{errors.newpassword && touched.newpassword ? errors.newpassword : ''}</span>
                                            </div>
                                        </div>
                                        {/* Password */}
                                        <div className="mb-4">
                                            <label htmlFor="inputPassword5" className="form-label">Confirm Password *</label>
                                            <div className="input-group input-group-lg">
                                                <span className="input-group-text bg-light rounded-start border-0 text-secondary px-3"><i className="fas fa-lock" /></span>


                                                <input

                                                    error={errors.cpassword && touched.cpassword}
                                                    margin="normal"
                                                    type="cpassword"
                                                    className="form-control border-0 bg-light rounded-end ps-1"
                                                    placeholder="*********"
                                                    id="name inputcpassword5"
                                                    name="cpassword"
                                                    label="Confirm Password"
                                                    value={values.cpassword}
                                                    fullWidth
                                                    onChange={handleChange}
                                                    onBlur={handleBlur}
                                                    variant="standard"

                                                />
                                                <span style={{ color: 'red' }}>{errors.cpassword && touched.cpassword ? errors.cpassword : ''}</span>

                                            </div>
                                        </div>
                                        {/* Check box */}
                                        
                                        {/* Button */}
                                        <div className="align-items-center mt-0">
                                            <div className="d-grid">
                                                <button className="btn btn-primary mb-0" type="submit">Submit</button>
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

export default ChangePassword;