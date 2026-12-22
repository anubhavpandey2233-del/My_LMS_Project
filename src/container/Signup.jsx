import { useFormik } from 'formik';
import React from 'react';
import { number, object, string } from 'yup';
import { continueWithGoogle, registerUser } from '../redux/slice/auth.slice';
import { useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router';


function Signup(props) {

    const dispatch = useDispatch()

    const navigate=useNavigate()

    let userSchema = object({
        name: string().required("Please enter name..."),
        email: string().required("Please enter email..."),
        password: string().required("Please enter password..."),
        number: number().required("Please enter password...")
    })

    const formik = useFormik({
        initialValues: {
            name: '',
            email: '',
            password: '',
            number: ''
        },
        validationSchema: userSchema,
        onSubmit: (values, { resetForm }) => {
            console.log(values);

            localStorage.setItem("userEmail",values.email)

            dispatch(registerUser(values));

          navigate("/verifyotp")

            resetForm()

        },
    });

    const { handleSubmit, touched, handleChange, handleBlur, errors, setValues, setFieldValue, values, setFieldTouched } = formik

    const handleGoogle=()=>{
        dispatch(continueWithGoogle())
    }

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
                        <div className="col-12 col-lg-6 m-auto">
                            <div className="row my-5">
                                <div className="col-sm-10 col-xl-8 m-auto">
                                    {/* Title */}
                                    <img src="assets/images/element/03.svg" className="h-40px mb-2" alt />
                                    <h2>Sign up for your account!</h2>
                                    <p className="lead mb-4">Nice to see you! Please Sign up with your account.</p>
                                    {/* Form START */}
                                    <form onSubmit={handleSubmit}>
                                        {/* Email */}


                                        <div className="mb-4">
                                            <label htmlFor="exampleInputname1" className="form-label">Name</label>
                                            <div className="input-group input-group-lg">
                                                <span className="input-group-text bg-light rounded-start border-0 text-secondary px-3"><i className="bi bi-envelope-fill" /></span>

                                                <input

                                                    error={errors.name && touched.name}
                                                    margin="normal"
                                                    id="name exampleInputname1"
                                                    name="name"
                                                    label="Name"
                                                    className="form-control border-0 bg-light rounded-end ps-1"
                                                    placeholder="Enter Name"
                                                    type="text"
                                                    value={values.name}
                                                    fullWidth
                                                    onChange={handleChange}
                                                    onBlur={handleBlur}
                                                    variant="standard"
                                                   
                                                />
                                               
                                                <span style={{color:'red'}}>{errors.name && touched.name ? errors.name : ''}</span>
                                            </div>
                                        </div>

                                        <div className="mb-4">
                                            <label htmlFor="exampleInputEmail1" className="form-label">Email address *</label>
                                            <div className="input-group input-group-lg">
                                                <span className="input-group-text bg-light rounded-start border-0 text-secondary px-3"><i className="bi bi-envelope-fill" /></span>

                                                <input
                                                    error={errors.email && touched.email}
                                                    margin="normal"
                                                    type="email"
                                                    className="form-control border-0 bg-light rounded-end ps-1"
                                                    placeholder="E-mail"
                                                    id="name exampleInputEmail1"
                                                    name="email"
                                                    label="Email"
                                                    value={values.email}
                                                    fullWidth
                                                    onChange={handleChange}
                                                    onBlur={handleBlur}
                                                    variant="standard"
                                                    
                                                />
                                                <span style={{color:'red'}}>{errors.email && touched.email ? errors.email : ''}</span>
                                            </div>
                                        </div>
                                        {/* Password */}
                                        <div className="mb-4">
                                            <label htmlFor="inputPassword5" className="form-label">Password *</label>
                                            <div className="input-group input-group-lg">
                                                <span className="input-group-text bg-light rounded-start border-0 text-secondary px-3"><i className="fas fa-lock" /></span>


                                                <input

                                                    error={errors.password && touched.password}
                                                    margin="normal"
                                                    type="password"
                                                    className="form-control border-0 bg-light rounded-end ps-1"
                                                    placeholder="*********"
                                                    id="name inputPassword5"
                                                    name="password"
                                                    label="Password"
                                                    value={values.password}
                                                    fullWidth
                                                    onChange={handleChange}
                                                    onBlur={handleBlur}
                                                    variant="standard"
                                                   
                                                />
                                                 <span style={{color:'red'}}>{errors.password && touched.password ? errors.password : ''}</span>

                                            </div>
                                        </div>
                                        {/* Confirm Password */}
                                        <div className="mb-4">
                                            <label htmlFor="inputnumber6" className="form-label">Number</label>
                                            <div className="input-group input-group-lg">
                                                <span className="input-group-text bg-light rounded-start border-0 text-secondary px-3"><i className="fas fa-lock" /></span>
                                                <input

                                                    error={errors.number && touched.number}
                                                    margin="normal"
                                                    type="number"
                                                    className="form-control border-0 bg-light rounded-end ps-1"
                                                    placeholder="+91------------"
                                                    id="name inputnumber6"
                                                    name="number"
                                                    label="number"
                                                    value={values.number}
                                                    fullWidth
                                                    onChange={handleChange}
                                                    onBlur={handleBlur}
                                                    variant="standard"
                                                   
                                                />
                                                <span style={{color:'red'}}>{errors.number && touched.number ? errors.number : ''}</span>
                                            </div>
                                        </div>
                                        {/* Check box */}
                                        <div className="mb-4">
                                            <div className="form-check">
                                                <input type="checkbox" className="form-check-input" id="checkbox-1" />
                                                <label className="form-check-label" htmlFor="checkbox-1">By signing up, you agree to the<a href="#"> terms of service</a></label>
                                            </div>
                                        </div>
                                        {/* Button */}
                                        <div className="align-items-center mt-0">
                                            <div className="d-grid">
                                                <button className="btn btn-primary mb-0"  type="submit">Sign Up</button>
                                            </div>
                                        </div>
                                    </form>
                                    {/* Form END */}
                                    {/* Social buttons */}
                                    <div className="row">
                                        {/* Divider with text */}
                                        <div className="position-relative my-4">
                                            <hr />
                                            <p className="small position-absolute top-50 start-50 translate-middle bg-body px-5">Or</p>
                                        </div>
                                        {/* Social btn */}
                                        <div className="col-xxl-6 d-grid">
                                            <button onClick={handleGoogle} href="#" className="btn bg-google mb-2 mb-xxl-0"><i className="fab fa-fw fa-google text-white me-2" />Signup with Google</button>
                                        </div>
                                        {/* Social btn */}
                                        <div className="col-xxl-6 d-grid">
                                            <a href="#" className="btn bg-facebook mb-0"><i className="fab fa-fw fa-facebook-f me-2" />Signup with Facebook</a>
                                        </div>
                                    </div>
                                    {/* Sign up link */}
                                    <div className="mt-4 text-center">
                                        <span >Already have an account?<Link onClick={()=>navigate("/login")} href="sign-in.html"> Sign in here</Link></span>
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

export default Signup;