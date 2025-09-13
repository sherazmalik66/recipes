
import image1 from '../src/Images/Chicken Karahi.jpg';
import './RecipesCategory.css'
function RecipesCategory() {
    return (
        <>


            <div className='container-fluid px-0' style={{ backgroundColor: "#f9fafb" }}>



                <div className="container-fluid d-flex align-items-center  px-md-4 px-lg-4 px-xl-4 border-bottom  fixed-top shadow-lg bg-white " style={{ height: 70, }}>
                    <nav className="navbar navbar-expand-sm navbar-light bg-white w-100 d-flex justify-content-between ">


                        <div className="child-content d-flex align-items-center gap-3">
                            <span style={{ fontSize: 24, color: "#f97316" }}>👨‍🍳</span>
                            <h3 className="fw-bold fs-3 mb-0">ChickenCraft</h3>
                        </div>




                        <button
                            className="navbar-toggler"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#navbarNav"
                        >
                            <span className="navbar-toggler-icon"></span>
                        </button>


                        <div className="div collapse navbar-collapse justify-content-end " id="navbarNav">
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








                <div style={{ paddingTop: 100, }} >
                    <h1 className='text-center fw-bold mb-3 fs-1'>Recipe Categories</h1>
                    <div className='d-flex justify-content-center'>
                        <p className='paragraph text-center fw-medium '>Explore our collection of chicken recipes organized by cooking method and style. From quick weeknight dinners to special occasion meals.</p>
                    </div>

                </div>

                <div className="row gx-4 gy-2 px-2 px-md-2 px-lg-3 px-xl-3 mx-0 mb-3">


                    <div className='col-md-6 col-xl-4 col-lg-4  p-3'  >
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

                                <span style={{ background: "#dcfce7", color: "black" }} className="badge position-absolute top-0 end-0 m-2 rounded-pill">
                                    Easy
                                </span>
                            </div>

                            <div className="px-3 py-3 p-0">
                                <div className="d-flex justify-content-between align-items-center mb-2">
                                    <h5 className='fw-bold fs-3'>
                                        Grilled Chicken
                                    </h5>
                                    <span className="badge rounded-pill " style={{ background: "#f4f4f5", color: "black" }}>
                                        12 recipes
                                    </span>
                                </div>

                                <p style={{ fontSize: "16px", fontWeight: 400 }}>
                                    Smoky and flavorful grilled chicken recipes perfect for outdoor cooking
                                </p>

                            </div>

                        </div>



                    </div>




                    <div className='col-md-6 col-xl-4 col-lg-4 p-3'  >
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

                                <span style={{ background: "#eab308" }} className="badge position-absolute top-0 end-0 m-2 rounded-pill">
                                    Medium
                                </span>
                            </div>

                            <div className="px-3 py-3 p-0">
                                <div className="d-flex justify-content-between align-items-center mb-2">
                                    <h5 className='fw-bold fs-3'>
                                        Fried Chicken
                                    </h5>
                                    <span className="badge rounded-pill " style={{ background: "#f4f4f5", color: "black" }}>
                                        8 recipes
                                    </span>
                                </div>

                                <p style={{ fontSize: "16px", fontWeight: 400 }}>
                                    Crispy, golden fried chicken recipes that are irresistibly delicious
                                </p>

                            </div>

                        </div>



                    </div>



                    <div className='col-md-6 col-xl-4 col-lg-4 p-3'  >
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

                                <span style={{ background: "#dcfce7", color: "black" }} className="badge position-absolute top-0 end-0 m-2 rounded-pill">
                                    Easy
                                </span>
                            </div>

                            <div className="px-3 py-3 p-0">
                                <div className="d-flex justify-content-between align-items-center mb-2">
                                    <h5 className='fw-bold fs-3'>
                                        Backed Chicken
                                    </h5>
                                    <span className="badge rounded-pill " style={{ background: "#f4f4f5", color: "black" }}>
                                        15 recipes
                                    </span>
                                </div>

                                <p style={{ fontSize: "16px", fontWeight: 400 }}>
                                    Healthy and easy baked chicken dishes for everyday meals
                                </p>

                            </div>

                        </div>



                    </div>



                    <div className='col-md-6 col-xl-4 col-lg-4  p-3'  >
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

                                <span style={{ background: "#eab308" }} className="badge position-absolute top-0 end-0 m-2 rounded-pill">
                                    Medium
                                </span>
                            </div>

                            <div className="px-3 py-3 p-0">
                                <div className="d-flex justify-content-between align-items-center mb-2">
                                    <h5 className='fw-bold fs-3'>
                                        Chicken Curry
                                    </h5>
                                    <span className="badge rounded-pill " style={{ background: "#f4f4f5", color: "black" }}>
                                        10 recipes
                                    </span>
                                </div>

                                <p style={{ fontSize: "16px", fontWeight: 400 }}>
                                    Aromatic and spicy chicken curry recipes from various cuisines
                                </p>

                            </div>

                        </div>



                    </div>


                    <div className='col-md-6 col-xl-4 col-lg-4  p-3'  >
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

                                <span style={{ background: "#dcfce7", color: "black" }} className="badge position-absolute top-0 end-0 m-2 rounded-pill">
                                    Easy
                                </span>
                            </div>

                            <div className="px-3 py-3 p-0">
                                <div className="d-flex justify-content-between align-items-center mb-2">
                                    <h5 className='fw-bold fs-3'>
                                        Chicken Soup
                                    </h5>
                                    <span className="badge rounded-pill " style={{ background: "#f4f4f5", color: "black" }}>
                                        7 recipes
                                    </span>
                                </div>

                                <p style={{ fontSize: "16px", fontWeight: 400 }}>
                                    Comforting and nourishing chicken soup recipes for any season
                                </p>

                            </div>

                        </div>



                    </div>



                    <div className='col-md-6 col-xl-4 col-lg-4  p-3'  >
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

                                <span style={{ background: "#eab308" }} className="badge position-absolute top-0 end-0 m-2 rounded-pill">
                                    Medium
                                </span>
                            </div>

                            <div className="px-3 py-3 p-0">
                                <div className="d-flex justify-content-between align-items-center mb-2">
                                    <h5 className='fw-bold fs-3'>
                                        Chicken Wings
                                    </h5>
                                    <span className="badge rounded-pill " style={{ background: "#f4f4f5", color: "black" }}>
                                        12 recipes
                                    </span>
                                </div>

                                <p style={{ fontSize: "16px", fontWeight: 400 }}>
                                    Finger-licking chicken wing recipes with various sauces and flavors
                                </p>

                            </div>

                        </div>



                    </div>







                </div>

            </div>

        </>
    )
}

export default RecipesCategory
