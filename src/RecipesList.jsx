import image1 from '../src/Images/Chicken Karahi.jpg';
import image2 from '../src/Images/Chicken Biryani.webp';
import image3 from '../src/Images/Chicken Tikka.jpg';
import image4 from '../src/Images/Chicken Jalfrezi.jpg';
import image5 from '../src/Images/Chicken Korma.avif';
import image6 from '../src/Images/Chicken Seekh Kebab.jpg';
import image7 from '../src/Images/chicken handi.jpg';
import image8 from '../src/Images/Achari Chicken.jfif';
import image9 from '../src/Images/Khan Pilav.jpg';
import { useNavigate } from 'react-router-dom';
import './RecipesList.css';


function RecipesList() {
    const navigate = useNavigate()
    return (
        <>



            <div className='container-fluid px-0' style={{ backgroundColor: "#f9fafb" }}>



                <div className="container-fluid px-md-4 px-lg-4 px-xl-4 border-bottom bg-white fixed-top shadow-lg" style={{ height: 70 }}>
                    <nav className="navbar navbar-expand-sm navbar-light bg-white w-100 d-flex justify-content-between">


                        <div className="d-flex align-items-center gap-3">
                            <span style={{ fontSize: 24, color: "#f97316" }}>👨‍🍳</span>
                            <h3 className="fw-bold fs-3 mb-0">ChickenCraft</h3>
                        </div>


                        <div className="div d-flex align-items-center gap-2 order-1 order-sm-2">

                            <button
                                onClick={() => navigate("/login")}
                                className="btn btn-primary btn-outline-warning text-black fw-medium"
                                style={{ height: 38, background: "#fff7eb", minWidth: 90, marginLeft: 10 }}
                            >
                                Login
                            </button>

                            <button
                                className="navbar-toggler"
                                type="button"
                                data-bs-toggle="collapse"
                                data-bs-target="#navbarNav"
                            >
                                <span className="navbar-toggler-icon"></span>
                            </button>
                        </div>

                        <div className="div collapse navbar-collapse justify-content-end order-2 order-sm-1" id="navbarNav">
                            <ul className="navbar-nav gap-2 align-items-center">
                                <li className="nav-item">
                                    <a href="/" className="nav-link fw-medium fs-5">Recipes</a>
                                </li>
                                <li className="nav-item">
                                    <a href="/recipes-category" className="nav-link fw-medium fs-5">Categories</a>
                                </li>
                            </ul>
                        </div>
                    </nav>
                </div>







                <div
                    className="parent-dev d-flex flex-column align-items-center justify-content-center text-center   px-3" 
                    style={{ backgroundColor: '#fff7eb' }}
                >
                    <h1
                        className="heading fw-semibold text-center fw-md-semibold fw-lg-bold fw-xl-bold mb-1 "

                    >
                        Discover Amazing <span style={{ color: '#f97316' }}>Chicken Recipes</span>
                    </h1>


                    <p className="paragraph text-muted mb-2 mb-md-2 mb-lg-3 mb-xl-4 fw-semibold mt-2" >
                        From crispy fried chicken to exotic curries, explore thousands of delicious chicken recipes from around the world.
                    </p>

                    <div className="d-flex mb-2 mb-md-2 mb-lg-3 mb-xl-4 mt-2" style={{ maxWidth: '500px', width: '100%' }}>
                        <input
                            style={{ height: 44, borderEndEndRadius: 0, borderStartEndRadius: 0 }}
                            type="text"
                            placeholder="Search chicken recipes..."
                            className="form-control recipe-search  border rounded-start"
                        />
                        <button className="btn text-white " style={{ borderEndStartRadius: 0, borderStartStartRadius: 0, background: "#f97316" }}>
                            🔍
                        </button>
                    </div>

                    <div className=" mt-3 pb-3">
                        <button onClick={() => navigate('/recipe-form')} className="btn  px-4 fw-semibold btn-outline-dark" style={{ borderRadius: 4, height: 46, width: 250 }}> Create Recipes</button>
                    </div>
                </div>







                <h5 className='heading-1 px-4 mb-4 fw-semibold fw-md-bold fw-lg-bold fw-xl-bold'>All recipes are currently visible</h5>






                <div className="row gx-4 gy-2 px-xl-3 px-1 px-md-2 px-lg-3 mx-0 mb-3">


                    <div className='col-md-6 col-lg-4   p-3'  >
                        <div className=' border rounded-2 p-0' style={{ background: "white" }}>
                            <div
                                className="position-relative"
                                style={{
                                    width: '100%',
                                    height: '180px',
                                    backgroundImage: `url(${image1})`,
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center',

                                }}
                            >
                                <span className="position-absolute top-0 start-0 m-2 bg-dark text-white px-2">
                                    ★ 4.9
                                </span>

                                <span style={{ background: "#eab308" }} className="badge position-absolute top-0 end-0 m-2 rounded-pill">
                                    Medium
                                </span>
                            </div>

                            <div className="px-3 pt-2 p-0">
                                <h5 className='fw-bold fs-normal'>Chicken Karahi</h5>
                                <p style={{ fontSize: "14px" }}>
                                    Traditional Pakistani chicken curry cooked in a wok with tomatoes and spices
                                </p>
                                <div className="d-flex justify-content-between text-muted mb-2">
                                    <small>⏱ 45 mins</small>
                                    <small>👥 6</small>
                                </div>
                                <div className="d-flex justify-content-between align-items-center ">
                                    <span className="badge text-bg-primary bg-dark rounded-pill " style={{ width: 50 }}>
                                        Easy
                                    </span>
                                    <small>12 ingredients</small>
                                </div>

                                <div className='mt-3 mb-2'>
                                    <button onClick={() => navigate("/detail-page")} className="btn btn-dark w-100">View Recipe</button>
                                </div>

                            </div>

                        </div>



                    </div>


                    <div className=' col-md-6 col-lg-4   p-3' >
                        <div className=' border rounded-2 p-0' style={{ background: "white" }}>
                            <div
                                className="position-relative "
                                style={{
                                    width: '100%',
                                    height: '180px',
                                    backgroundImage: `url(${image2})`,
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center',
                                }}
                            >
                                <span className="position-absolute top-0 start-0 m-2 bg-dark text-white px-2">
                                    ★ 4.9
                                </span>

                                <span style={{ background: "#ef4444" }} className="badge  position-absolute top-0 end-0 m-2 rounded-pill">
                                    Hard
                                </span>
                            </div>

                            <div className="pt-2 px-3 p-0">
                                <h5 className='fw-bold fs-normal'>Chicken Biryani</h5>
                                <p style={{ fontSize: "14px" }}>
                                    Aromatic basmati rice layered with spiced chicken and cooked to perfection
                                </p>
                                <div className="d-flex justify-content-between text-muted mb-2">
                                    <small>⏱ 45 mins</small>
                                    <small>👥 6</small>
                                </div>
                                <div className="d-flex justify-content-between align-items-center mb-2">
                                    <span
                                        className="badge text-bg-primary bg-dark rounded-pill py-1"
                                        style={{ width: 50 }}
                                    >
                                        Easy
                                    </span>
                                    <small>12 ingredients</small>
                                </div>
                                <div className='mt-3 mb-2'>
                                    <button onClick={() => navigate("/detail-page")} className="btn btn-dark w-100">View Recipe</button>
                                </div>
                            </div>

                        </div>



                    </div>


                    <div className='col-md-6 col-lg-4  p-3'>
                        <div className=' border rounded-2 p-0' style={{ background: "white" }}>
                            <div
                                className="position-relative "
                                style={{
                                    width: '100%',
                                    height: '180px',
                                    backgroundImage: `url(${image3})`,
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center',
                                }}
                            >
                                <span className="position-absolute top-0 start-0 m-2 bg-dark text-white px-2">
                                    ★ 4.9
                                </span>

                                <span style={{ background: "#22c55e" }} className="badge position-absolute top-0 end-0 m-2 rounded-pill">
                                    Easy
                                </span>
                            </div>

                            <div className="pt-2 px-3 p-0">
                                <h5 className='fw-bold fs-normal'>Chicken Tikka</h5>
                                <p style={{ fontSize: "14px" }}>
                                    Marinated chicken pieces grilled to perfection with Pakistani spices
                                </p>
                                <div className="d-flex justify-content-between text-muted mb-2">
                                    <small>⏱ 45 mins</small>
                                    <small>👥 6</small>
                                </div>
                                <div className="d-flex justify-content-between align-items-center mb-2">
                                    <span
                                        className="badge text-bg-primary bg-dark rounded-pill py-1"
                                        style={{ width: 50 }}
                                    >
                                        Easy
                                    </span>
                                    <small>12 ingredients</small>
                                </div>
                                <div className='mt-3 mb-2'>
                                    <button onClick={() => navigate("/detail-page")} className="btn btn-dark w-100">View Recipe</button>
                                </div>
                            </div>

                        </div>



                    </div>


                    <div className=' col-md-6 col-lg-4  p-3' >
                        <div className=' border rounded-2 p-0' style={{ background: "white" }}>
                            <div
                                className="position-relative "
                                style={{
                                    width: '100%',
                                    height: '180px',
                                    backgroundImage: `url(${image4})`,
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center',
                                }}
                            >
                                <span className="position-absolute top-0 start-0 m-2 bg-dark text-white px-2">
                                    ★ 4.9
                                </span>

                                <span style={{ background: "#eab308" }} className="badge position-absolute top-0 end-0 m-2 rounded-pill">
                                    Medium
                                </span>
                            </div>

                            <div className="pt-2 px-3 p-0">
                                <h5 className='fw-bold fs-normal'>Chicken Jalfrezi</h5>
                                <p style={{ fontSize: "14px" }}>
                                    Stir-fried chicken with colorful bell peppers and onions in spicy gravy
                                </p>
                                <div className="d-flex justify-content-between text-muted mb-2">
                                    <small>⏱ 45 mins</small>
                                    <small>👥 6</small>
                                </div>
                                <div className="d-flex justify-content-between align-items-center mb-2">
                                    <span
                                        className="badge text-bg-primary bg-dark rounded-pill py-1"
                                        style={{ width: 50 }}
                                    >
                                        Easy
                                    </span>
                                    <small>12 ingredients</small>
                                </div>
                                <div className='mt-3 mb-2'>
                                    <button onClick={() => navigate("/detail-page")} className="btn btn-dark w-100">View Recipe</button>
                                </div>
                            </div>

                        </div>



                    </div>


                    <div className='col-md-6 col-lg-4  p-3' >
                        <div className=' border rounded-2 p-0' style={{ background: "white" }}>
                            <div
                                className="position-relative"
                                style={{
                                    width: '100%',
                                    height: '180px',
                                    backgroundImage: `url(${image5})`,
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center',

                                }}
                            >
                                <span className="position-absolute top-0 start-0 m-2 bg-dark text-white px-2">
                                    ★ 4.9
                                </span>

                                <span style={{ background: "#eab308" }} className="badge position-absolute top-0 end-0 m-2 rounded-pill">
                                    Medium
                                </span>
                            </div>

                            <div className="px-3 pt-2 p-0">
                                <h5 className='fw-bold fs-normal'>Chicken Korma</h5>
                                <p style={{ fontSize: "14px" }}>
                                    Rich and creamy Mughlai-style chicken curry with aromatic spices
                                </p>
                                <div className="d-flex justify-content-between text-muted mb-2">
                                    <small>⏱ 45 mins</small>
                                    <small>👥 6</small>
                                </div>
                                <div className="d-flex justify-content-between align-items-center ">
                                    <span className="badge text-bg-primary bg-dark rounded-pill " style={{ width: 50 }}>
                                        Easy
                                    </span>
                                    <small>12 ingredients</small>
                                </div>

                                <div className='mt-3 mb-2'>
                                    <button onClick={() => navigate("/detail-page")} className="btn btn-dark w-100">View Recipe</button>
                                </div>

                            </div>

                        </div>



                    </div>


                    <div className=' col-md-6 col-lg-4  p-3' >
                        <div className=' border rounded-2 p-0' style={{ background: "white" }}>
                            <div
                                className="position-relative"
                                style={{
                                    width: '100%',
                                    height: '180px',
                                    backgroundImage: `url(${image6})`,
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center',
                                }}
                            >
                                <span className="position-absolute top-0 start-0 m-2 bg-dark text-white px-2">
                                    ★ 4.9
                                </span>

                                <span style={{ background: "#eab308" }} className="badge position-absolute top-0 end-0 m-2 rounded-pill">
                                    Medium
                                </span>
                            </div>

                            <div className="pt-2 px-3 p-0">
                                <h5 className='fw-bold fs-normal'>Chicken Seekh Kabab</h5>
                                <p style={{ fontSize: "14px" }}>
                                    Spiced ground chicken formed into sausages and grilled on skewers
                                </p>
                                <div className="d-flex justify-content-between text-muted mb-2">
                                    <small>⏱ 45 mins</small>
                                    <small>👥 6</small>
                                </div>
                                <div className="d-flex justify-content-between align-items-center mb-2">
                                    <span className="badge text-bg-primary bg-dark rounded-pill " style={{ width: 50 }}>
                                        Easy
                                    </span>
                                    <small>12 ingredients</small>
                                </div>
                                <div className='mt-3 mb-2'>
                                    <button onClick={() => navigate("/detail-page")} className="btn btn-dark w-100">View Recipe</button>
                                </div>
                            </div>

                        </div>



                    </div>


                    <div className='col-md-6 col-lg-4  p-3'>
                        <div className=' border rounded-2 p-0' style={{ background: "white" }}>
                            <div
                                className="position-relative text-center"
                                style={{
                                    width: '100%',
                                    height: '180px',
                                    backgroundImage: `url(${image7})`,
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center',

                                }}
                            >
                                <span className="position-absolute top-0 start-0 m-2 bg-dark text-white px-2">
                                    ★ 4.9
                                </span>

                                <span style={{ background: "#eab308" }} className="badge position-absolute top-0 end-0 m-2 rounded-pill">
                                    Medium
                                </span>
                            </div>

                            <div className="pt-2 px-3 p-0">
                                <h5 className='fw-bold fs-normal'>Chicken Handi</h5>
                                <p style={{ fontSize: "14px" }}>
                                    Traditional chicken curry cooked in a clay pot with rich tomato gravy
                                </p>
                                <div className="d-flex justify-content-between text-muted mb-2">
                                    <small>⏱ 45 mins</small>
                                    <small>👥 6</small>
                                </div>
                                <div className="d-flex justify-content-between align-items-center mb-2">
                                    <span className="badge text-bg-primary bg-dark rounded-pill " style={{ width: 50 }}>
                                        Easy
                                    </span>
                                    <small>12 ingredients</small>
                                </div>
                                <div className='mt-3 mb-2'>
                                    <button onClick={() => navigate("/detail-page")} className="btn btn-dark w-100">View Recipe</button>
                                </div>
                            </div>

                        </div>



                    </div>


                    <div className=' col-md-6 col-lg-4  p-3' >
                        <div className=' border rounded-2 p-0' style={{ background: "white" }}>
                            <div
                                className="position-relative "
                                style={{
                                    width: '100%',
                                    height: '180px',
                                    backgroundImage: `url(${image8})`,
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center',
                                }}
                            >
                                <span className="position-absolute top-0 start-0 m-2 bg-dark text-white px-2">
                                    ★ 4.9
                                </span>

                                <span style={{ background: "#eab308" }} className="badge text-white position-absolute top-0 end-0 m-2 rounded-pill">
                                    medium
                                </span>
                            </div>

                            <div className="pt-2 px-3 p-0">
                                <h5 className='fw-bold fs-normal'>Achari Chicken</h5>
                                <p style={{ fontSize: "14px" }}>
                                    Spicy chicken curry inspired by traditional pickle flavors, perfect with warm naan.
                                </p>
                                <div className="d-flex justify-content-between text-muted mb-2">
                                    <small>⏱ 45 mins</small>
                                    <small>👥 6</small>
                                </div>
                                <div className="d-flex justify-content-between align-items-center mb-2">
                                    <span className="badge text-bg-primary bg-dark rounded-pill py-1 " style={{ width: 50 }}>
                                        Easy
                                    </span>
                                    <small>12 ingredients</small>
                                </div>
                                <div className='mt-3 mb-2'>
                                    <button onClick={() => navigate("/detail-page")} className="btn btn-dark w-100">View Recipe</button>
                                </div>
                            </div>

                        </div>


                    </div>


                    <div className='col-md-6 col-lg-4  p-3 d-md-none d-lg-block d-xl-block'>
                        <div className='border rounded-2 p-0' style={{ background: "white" }}>
                            <div
                                className="position-relative"
                                style={{
                                    width: '100%',
                                    height: '180px',
                                    backgroundImage: `url(${image9})`,
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center',
                                }}
                            >
                                <span className="position-absolute top-0 start-0 m-2 bg-dark text-white px-2">
                                    ★ 4.9
                                </span>

                                <span
                                    style={{ background: "#eab308" }}
                                    className="badge text-white position-absolute top-0 end-0 m-2 rounded-pill"
                                >
                                    Medium
                                </span>
                            </div>

                            <div className="pt-2 px-3 p-0">
                                <h5 className='fw-bold fs-normal'>Khan Pilav</h5>
                                <p style={{ fontSize: "14px" }}>
                                    A luxurious Pakistani rice dish made with dried fruits and tender meat, often served on special occasions.
                                </p>
                                <div className="d-flex justify-content-between text-muted mb-2">
                                    <small>⏱ 50 mins</small>
                                    <small>👥 5</small>
                                </div>
                                <div className="d-flex justify-content-between align-items-center mb-2">
                                    <span
                                        className="badge text-bg-primary bg-dark rounded-pill py-1"
                                        style={{ width: 50 }}
                                    >
                                        Easy
                                    </span>
                                    <small>10 ingredients</small>
                                </div>
                                <div className='mt-3 mb-2'>
                                    <button onClick={() => navigate("/detail-page")} className="btn btn-dark w-100">View Recipe</button>
                                </div>
                            </div>
                        </div>
                    </div>




                </div>








            </div>




        </>
    )
}

export default RecipesList

































