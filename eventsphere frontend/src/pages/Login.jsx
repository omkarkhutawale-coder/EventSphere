import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import AuthService from "../services/AuthService";

const Login = () => {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);



    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };



    const handleSubmit = async (e) => {

        e.preventDefault();


        if (!formData.email.trim()) {

            toast.error("Email is required");
            return;

        }


        if (!formData.password.trim()) {

            toast.error("Password is required");
            return;

        }



        try {

            setLoading(true);


            const response = await AuthService.login(formData);


            console.log("LOGIN RESPONSE:", response);



            localStorage.setItem(
                "token",
                response.token
            );


            localStorage.setItem(
                "role",
                response.role
            );



            // Store logged-in user details

            localStorage.setItem(
                "user",
                JSON.stringify({

                    name: response.name,

                    email: response.email

                })
            );



            toast.success("Login Successful");



            switch (response.role) {


                case "ROLE_ADMIN":

                    navigate("/admin/dashboard");

                    break;



                case "ROLE_VENDOR":

                    navigate("/vendor/dashboard");

                    break;



                case "ROLE_CUSTOMER":

                    navigate("/customer/dashboard");

                    break;



                default:

                    navigate("/");

            }



        } catch (error) {


            toast.error(
                error.response?.data?.message ||
                "Invalid Email or Password"
            );


        } finally {

            setLoading(false);

        }


    };



    return (

        <div className="container">

            <div className="row justify-content-center align-items-center vh-100">

                <div className="col-lg-5 col-md-7">

                    <div className="card shadow-lg">

                        <div className="card-body p-5">


                            <h2 className="text-center mb-4">
                                Login
                            </h2>



                            <form onSubmit={handleSubmit}>


                                <div className="mb-3">

                                    <label>Email</label>


                                    <input

                                        type="email"

                                        name="email"

                                        className="form-control"

                                        placeholder="Enter Email"

                                        value={formData.email}

                                        onChange={handleChange}

                                    />


                                </div>





                                <div className="mb-3">


                                    <label>Password</label>


                                    <div className="input-group">


                                        <input

                                            type={
                                                showPassword
                                                    ? "text"
                                                    : "password"
                                            }

                                            name="password"

                                            className="form-control"

                                            placeholder="Enter Password"

                                            value={formData.password}

                                            onChange={handleChange}

                                        />


                                        <button

                                            type="button"

                                            className="btn btn-outline-secondary"

                                            onClick={() =>
                                                setShowPassword(!showPassword)
                                            }

                                        >

                                            {
                                                showPassword
                                                ? "Hide"
                                                : "Show"
                                            }

                                        </button>


                                    </div>


                                </div>





                                <div className="d-flex justify-content-between mb-3">


                                    <div className="form-check">

                                        <input

                                            className="form-check-input"

                                            type="checkbox"

                                        />


                                        <label className="form-check-label">

                                            Remember Me

                                        </label>


                                    </div>


                                    <Link to="/forgot-password">
                                        Forgot Password?
                                    </Link>


                                </div>





                                <button

                                    className="btn btn-primary w-100"

                                    disabled={loading}

                                >

                                    {
                                        loading
                                        ? "Logging In..."
                                        : "Login"
                                    }


                                </button>



                            </form>





                            <hr />



                            <p className="text-center">


                                Don't have an account?


                                <Link

                                    to="/register"

                                    className="ms-2"

                                >

                                    Register

                                </Link>


                            </p>





                            <div className="text-center">


                                <Link

                                    to="/"

                                    className="btn btn-outline-dark"

                                >

                                    Back to Home

                                </Link>


                            </div>


                        </div>


                    </div>


                </div>


            </div>


        </div>

    );

};


export default Login;