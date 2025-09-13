import { useNavigate } from "react-router-dom"
import image1 from "../src/Images/img-1.webp"
import './DetailPage.css'

function DetailPage() {
    const navigate = useNavigate()
    return (
        <>

            <div style={{ background: "#fffce9" }} className='d-flex flex-column align-items-center '>

                <div className="mt-4 d-flex flex-column align-items-center px-2">
                    <img src={image1} height={100} width={100} style={{ marginBottom: 15, borderRadius: 50 }} />
                    <h2 className="heading text-center mb-2  fw-bold">Delicious Chicken Recipe Details</h2>
                    <p className="paragraph text-center text-muted">Discover the ingredients and easy steps to cook a tasty chicken dish at home. Perfect for both new and experienced cooks.</p>
                </div>

                <div className="card-component px-3" style={{ background: "transparent", border: 0 }}>

                    <div className="image-card mb-4 shadow-none p-0 border-none" style={{ border: 0 }}>

                        <img src={image1} height={"100%"} width={"100%"} style={{ objectFit: "cover", borderRadius: 6 }} />

                    </div>



                    <div className="card mb-4 mt-2" style={{ border: 0, background: "transparent" }}>
                        <div className="row gy-3">
                            <div className="col-md-6" >
                                <div className="border d-flex align-items-center gap-3 rounded px-4 shadow-none " style={{ height: "90px", background: "white" }}>
                                    <div className="" style={{ fontSize: "24px", color: "blue" }}>
                                        👨‍🍳
                                    </div>
                                    <div>
                                        <h6 className="fw-bold mb-0">Cook Time</h6>
                                        <p className="mb-0 text-muted p-0">75 minutes</p>
                                    </div>
                                </div>
                            </div>



                            <div className="col-md-6" >
                                <div className="border d-flex align-items-center gap-3 rounded px-4 shadow-none " style={{ height: "90px", background: "white" }}>
                                    <div className="" style={{ fontSize: "24px", color: "blue" }}>
                                        👥
                                    </div>
                                    <div>
                                        <h6 className="fw-bold mb-0 fs-6 ">Service</h6>
                                        <p className="mb-0 text-muted p-0 "> 4-6 People</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>



                    <div className=" card shadow-none mb-4 " style={{ border: 0, background: "transparent" }}>
                        <div className="row g-4">

                            <div className="col-md-12 col-lg-6 col-xl-6">
                                <div className="border rounded border bg-white py-4">
                                    <h2 className="px-3">Ingredients</h2>
                                    <ul className="mt-3">
                                        <li className="mb-2 fw-normal mx-4">1 kg chicken (cut into pieces)</li>
                                        <li className="mb-2 fw-normal mx-4">3 tablespoons oil</li>
                                        <li className="mb-2 fw-normal mx-4">2 medium onions (finely chopped)</li>
                                        <li className="mb-2 fw-normal mx-4">1 tablespoon ginger-garlic paste</li>
                                        <li className="mb-2 fw-normal mx-4">2 large tomatoes (chopped)</li>
                                        <li className="mb-2 fw-normal mx-4">2-3 green chilies (sliced)</li>
                                        <li className="mb-2 fw-normal mx-4">1 teaspoon salt (or to taste)</li>
                                        <li className="mb-2 fw-normal mx-4">1 teaspoon red chili powder</li>
                                        <li className="mb-2 fw-normal mx-4">½ teaspoon turmeric powder</li>
                                        <li className="mb-2 fw-normal mx-4">1 teaspoon coriander powder</li>
                                        <li className="mb-2 fw-normal mx-4">½ cup water (as needed for gravy)</li>
                                        <li className="mb-2 fw-normal mx-4">½ teaspoon garam masala</li>
                                        <li className="mb-2 fw-normal mx-4">Fresh coriander leaves (chopped, for garnish)</li>
                                    </ul>
                                </div>
                            </div>


                            <div className="col-md-12  col-lg-6 col-xl-6">
                                <div className="border rounded bg-white py-4">
                                    <h2 className="px-3">Instruction</h2>
                                    <ul className="mt-3">
                                        <li className="mb-2 fw-normal mx-4">1 whole chicken (3-4 lbs)</li>
                                        <li className="mb-2 fw-normal mx-4">2 tablespoons olive oil</li>
                                        <li className="mb-2 fw-normal mx-4">1 teaspoon salt.</li>
                                        <li className="mb-2 fw-normal mx-4">1/2 teaspoon black pepper</li>
                                        <li className="mb-2 fw-normal mx-4">1 teaspoon garlic powder.</li>
                                        <li className="mb-2 fw-normal mx-4">1 teaspoon paprika</li>
                                        <li className="mb-2 fw-normal mx-4">1/2 teaspoon dried thyme</li>
                                        <li className="mb-2 fw-normal mx-4">1/2 teaspoon dried rosemary</li>
                                        <li className="mb-2 fw-normal mx-4">1 lemon (sliced)</li>
                                        <li className="mb-2 fw-normal mx-4">2 cloves garlic (minced)</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="card p-sm-2 p-md-4 p-lg-4 p-xl-4 shadow-none mt-4 mb-4" >
                        <div className="d-flex gap-4 justify-content-sm-center justify-content-md-end justify-content-lg-end justify-content-xl-end align-item-center p-3">
                            <button onClick={() => navigate(-1)} className="btn btn-outline-dark fw-medium" style={{ width: "160px", height: "46px" }}>
                                Delete
                            </button>
                            <button className="btn btn-outline-dark fw-medium" data-bs-toggle="modal" data-bs-target="#exampleModal" data-whatever="@mdo" style={{ width: "160px", height: "46px" }}>
                                Update Recipe
                            </button>
                        </div>
                    </div>



                </div>






            </div>


        </>
    )
}

export default DetailPage
