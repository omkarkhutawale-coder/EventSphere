import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const Register = () => {

    const navigate = useNavigate();

    const [showPassword, setShowPassword] = useState(false);

    const [loading, setLoading] = useState(false);


    const [formData, setFormData] = useState({

        name: "",
        email: "",
        phone: "",
        password: "",
        confirmPassword: "",

        role: "ROLE_CUSTOMER",

        // Vendor fields
        bizname: "",
        addr: "",
        city: "",
        state: "",
        catId: ""

    });


    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData({

            ...formData,
            [name]: value

        });

    };



    const validateForm = () => {


        if (!formData.name.trim()) {

            toast.error("Name is required");
            return false;

        }


        if (!formData.email.trim()) {

            toast.error("Email is required");
            return false;

        }


        if (!formData.phone.trim()) {

            toast.error("Phone number is required");
            return false;

        }


        if (!formData.password.trim()) {

            toast.error("Password is required");
            return false;

        }


        if (formData.password !== formData.confirmPassword) {

            toast.error("Passwords do not match");
            return false;

        }



        // Vendor validation

        if (formData.role === "ROLE_VENDOR") {


            if (!formData.bizname.trim()) {

                toast.error("Business Name is required");
                return false;

            }


            if (!formData.addr.trim()) {

                toast.error("Address is required");
                return false;

            }


            if (!formData.city.trim()) {

                toast.error("City is required");
                return false;

            }


            if (!formData.state.trim()) {

                toast.error("State is required");
                return false;

            }


            if (!formData.catId) {

                toast.error("Category is required");
                return false;

            }

        }


        return true;

    };




    const handleSubmit = async (e) => {

        e.preventDefault();


        if (!validateForm()) {

            return;

        }



        try {


            setLoading(true);



            const payload = {

                name: formData.name,

                email: formData.email,

                phone: formData.phone,

                password: formData.password,

                role: formData.role

            };



            // Add vendor fields only for vendor

            if (formData.role === "ROLE_VENDOR") {


                payload.bizname = formData.bizname;

                payload.addr = formData.addr;

                payload.city = formData.city;

                payload.state = formData.state;

                payload.catId = Number(formData.catId);


            }




            const response = await axios.post(

                "http://localhost:8080/api/auth/register",

                payload

            );



            toast.success("Registration Successful");


            navigate("/login");



        } catch (error) {


            console.log(error);


            if (error.response) {

                toast.error(

                    error.response.data.message ||

                    "Registration Failed"

                );

            }

            else {

                toast.error("Server not reachable");

            }


        }

        finally {

            setLoading(false);

        }


    };






    return (

        <div className="container mt-5">


            <div className="row justify-content-center">


                <div className="col-md-6">


                    <div className="card shadow p-4">


                        <h2 className="text-center mb-4">

                            Register

                        </h2>




                        <form onSubmit={handleSubmit}>


                            {/* Name */}

                            <div className="mb-3">

                                <label className="form-label">

                                    Name

                                </label>


                                <input

                                    type="text"

                                    className="form-control"

                                    name="name"

                                    value={formData.name}

                                    onChange={handleChange}

                                    placeholder="Enter Name"

                                />

                            </div>





                            {/* Email */}

                            <div className="mb-3">


                                <label className="form-label">

                                    Email

                                </label>


                                <input

                                    type="email"

                                    className="form-control"

                                    name="email"

                                    value={formData.email}

                                    onChange={handleChange}

                                    placeholder="Enter Email"

                                />


                            </div>






                            {/* Phone */}

                            <div className="mb-3">


                                <label className="form-label">

                                    Phone Number

                                </label>


                                <input

                                    type="text"

                                    className="form-control"

                                    name="phone"

                                    value={formData.phone}

                                    onChange={handleChange}

                                    placeholder="Enter Phone Number"

                                />


                            </div>






                            {/* Password */}

                            <div className="mb-3">


                                <label className="form-label">

                                    Password

                                </label>


                                <div className="input-group">


                                    <input

                                        type={

                                            showPassword

                                                ?

                                                "text"

                                                :

                                                "password"

                                        }


                                        className="form-control"

                                        name="password"

                                        value={formData.password}

                                        onChange={handleChange}

                                        placeholder="Enter Password"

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

                                                ?

                                                "Hide"

                                                :

                                                "Show"

                                        }


                                    </button>


                                </div>


                            </div>






                            {/* Confirm Password */}

                            <div className="mb-3">


                                <label className="form-label">

                                    Confirm Password

                                </label>


                                <input


                                    type="password"


                                    className="form-control"


                                    name="confirmPassword"


                                    value={formData.confirmPassword}


                                    onChange={handleChange}


                                    placeholder="Confirm Password"


                                />


                            </div>







                            {/* Role */}

                            <div className="mb-3">

                                <label className="form-label fw-semibold">

                                    Register As

                                </label>

                                <select

                                    className="form-select"

                                    name="role"

                                    value={formData.role}

                                    onChange={handleChange}

                                >

                                    <option value="ROLE_CUSTOMER">

                                        Customer (Book Events & Services)

                                    </option>

                                    <option value="ROLE_VENDOR">

                                        Vendor (Provide Services & Listings)

                                    </option>

                                    <option value="ROLE_ADMIN">

                                        Admin (Platform Management)

                                    </option>

                                </select>

                            </div>

                            {formData.role === "ROLE_ADMIN" && (
                                <div className="alert alert-warning border-0 rounded-3 small mb-3">
                                    🛡️ <strong>Admin Account:</strong> Admin role grants access to Super Admin Command Center (`admin@eventsphere.com`).
                                </div>
                            )}








                            {/* Vendor Section */}


                            {

                                formData.role === "ROLE_VENDOR" &&


                                <>

                                    <hr />


                                    <h5 className="mb-3">

                                        Vendor Details

                                    </h5>



                                    <div className="mb-3">


                                        <label className="form-label">

                                            Business Name

                                        </label>


                                        <input

                                            type="text"

                                            className="form-control"

                                            name="bizname"

                                            value={formData.bizname}

                                            onChange={handleChange}

                                            placeholder="Enter Business Name"

                                        />

                                    </div>






                                    <div className="mb-3">


                                        <label className="form-label">

                                            Address

                                        </label>


                                        <input

                                            type="text"

                                            className="form-control"

                                            name="addr"

                                            value={formData.addr}

                                            onChange={handleChange}

                                            placeholder="Enter Address"

                                        />


                                    </div>








                                    <div className="mb-3">


                                        <label className="form-label">

                                            City

                                        </label>


                                        <input

                                            type="text"

                                            className="form-control"

                                            name="city"

                                            value={formData.city}

                                            onChange={handleChange}

                                            placeholder="Enter City"

                                        />


                                    </div>








                                    <div className="mb-3">


                                        <label className="form-label">

                                            State

                                        </label>


                                        <input

                                            type="text"

                                            className="form-control"

                                            name="state"

                                            value={formData.state}

                                            onChange={handleChange}

                                            placeholder="Enter State"

                                        />


                                    </div>









                                    <div className="mb-3">


                                        <label className="form-label">

                                            Category

                                        </label>



                                        <select


                                            className="form-select"


                                            name="catId"


                                            value={formData.catId}


                                            onChange={handleChange}


                                        >



                                            <option value="">


                                                Select Category


                                            </option>


                                            <option value="1">

                                                Photography

                                            </option>


                                            <option value="2">

                                                Decoration

                                            </option>



                                            <option value="3">

                                                Catering

                                            </option>



                                            <option value="4">

                                                Venue

                                            </option>



                                            <option value="5">

                                                Music

                                            </option>



                                        </select>


                                    </div>



                                </>

                            }





                            <button


                                className="btn btn-primary w-100"


                                disabled={loading}


                            >


                                {

                                    loading

                                        ?

                                        "Registering..."

                                        :

                                        "Register"

                                }


                            </button>



                        </form>


                    </div>


                </div>


            </div>


        </div>


    );

};


export default Register;