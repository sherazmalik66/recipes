import React from 'react'
import image1 from "../src/Images/img-1.webp"
const Register = () => {
    return (
        <>

            <div className="d-flex" style={{ height: "100vh", backgroundColor: "#f2f4f8ff" }}>


                <div className='image-content bg-primary' >
                    <img src={image1} alt="" style={{ height: "100%", width: "100%", objectFit: "cover" }} />
                </div>

                <div  className="user-content d-flex justify-content-center align-items-center">
                    <form
                        style={{ width: "80%" }}
                    >
                        <h1 style={{ textAlign: "center", color: "black" }} className="mb-4">Register Page</h1>


                        <div style={{ marginTop: "30px" }}>
                            <input
                                className="border"
                                style={{ height: 50, width: "100%", borderRadius: "6px", padding: "10px", }}
                                type="email"
                                name="email"
                                placeholder="Enter your Name"
                            />
                        </div>

                        <div style={{ marginTop: "30px" }} >
                            <input

                                className="border"
                                style={{ height: 50, width: "100%", borderRadius: "6px", padding: "10px", }}
                                type="email"
                                name="email"
                                placeholder="Enter your email"
                            />
                        </div>

                        <div style={{ marginTop: "30px" }} >
                            <input
                                style={{ height: 50, width: "100%", borderRadius: "6px", padding: "10px", }}
                                type="password"
                                name="password"
                                className="border"
                                placeholder="Enter your password"
                            />
                        </div>

                        <button className="btn btn-light w-100 border  " style={{ height: 50, width: "100%", borderRadius: "6px", padding: "10px", marginTop: "30px" }}>Register</button>


                        <div className="text-center" style={{ marginTop: "30px" }}>
                            <p style={{ color: "black", marginTop: "10px" }} >
                                Already have an account? <a href='/login'>LogIn</a>
                            </p>
                        </div>


                    </form>
                </div>

            </div>

        </>
    )
}

export default Register
