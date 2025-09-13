
import { useNavigate } from "react-router-dom";
import image1 from "../src/Images/img-1.webp";
import { useState } from "react";
import './RecipeForm.css'
function RecipeForm() {
    const navigate = useNavigate()




    // const data = {
    //     name: "",
    //     desc: "",
    //     category: "",
    //     ingredients: [],
    //     steps: [""]
    // }


    const [info, setInfo] = useState({
        name: "",
        description: "",
        category: "",
    })

    const [ setIngredients] = useState([])

    const [addIngredient, setAddIngredient] = useState({
        name: "",
        unit: "",
        quantity: ""
    })

    const units = [
        "cup",
        "tbsp",
        "tsp",
        "liters",
        "piece",
        "pinch",
        "can",
        "clove",
        "drop",
        "bunch"
    ]

    const newIngredientAdd = () => {
        setIngredients((ingredients) => [...ingredients, addIngredient])
        setAddIngredient({ name: "", unit: "", quantity: "" })
    }
    // console.log(ingredients)

    const categories = [
        "Breakfast",
        "Lunch",
        "Dinner",
        "Dessert"
    ]

    return (
        <>

            <div style={{ background: "#fffce9" }} className='d-flex flex-column align-items-center px-3'>

                <div className="mt-4 d-flex flex-column align-items-center ">
                    <img src={image1} height={100} width={100} style={{ marginBottom: 15, borderRadius: 50 }} />
                    <h2 className="text-center mb-2  fw-bold fs-2">Create New Recipe</h2>
                    <p className="text-center fs-5 fw-medium  text-muted mb-4">Share your delicious creation with the world</p>
                </div>
                 <div className="card-component" style={{ background: "transparent", border: 0}}>

                <div className="card shadow-none mb-4 p-3" >
                    <div className="card-body p-4">

                        <h4 className='fw-bold'>
                            New Recipe Details
                        </h4>

                        <p className="text-muted">Basic information about your recipe</p>

                        <form>
                            <div className="mb-4">
                                <label className="form-label fw-medium">Recipe Name *</label>
                                <input type="text" onChange={(e) => setInfo({
                                    name: e.target.value
                                })} value={info.name} className="form-control" placeholder="Enter recipe name" />
                            </div>

                            <div className="mb-4">
                                <label className="form-label fw-medium">Description</label>
                                <textarea onChange={(e) => setInfo({
                                    ...info,
                                    description: e.target.value
                                })} value={info.description} className="form-control" rows="3" placeholder="Describe your recipe..." />
                            </div>

                            <div className="mb-3">
                                <label className="form-label fw-medium">Category</label>
                                <select className="form-select" value={info.category} onChange={(e) => setInfo({
                                    ...info,
                                    category: e.target.value,
                                })}>
                                    {categories.map((category, index) => (
                                        <option key={index} value={category}>{category}</option>
                                    ))}
                                </select>
                            </div>

                        </form>
                    </div>
                </div>

                <div className="card mb-4 shadow-none p-3" >
                    <div className="card-body">
                        <h4>Ingredients</h4>
                        <p className="text-muted">Add all the ingredients needed for your recipe</p>


                        <div className="row align-items-end mb-3">
                            <div className="col-md-3">
                                <label className="form-label fw-medium" >Name</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    onChange={(e) => setAddIngredient({
                                        ...addIngredient,
                                        name: e.target.value,

                                    })}
                                />
                            </div>
                            <div className="col-md-3">
                                <label className="form-label fw-medium">Unit</label>
                                <select
                                    className="form-select"
                                    onChange={(e) => setAddIngredient({
                                        ...addIngredient,
                                        unit: e.target.value

                                    })}
                                    value={addIngredient.unit}
                                >
                                    <option value="" disabled hidden>Select unit </option>

                                    {units.map((unit, index) => (
                                        <option key={index} value={unit}>{unit}</option>
                                    ))}

                                </select>
                            </div>
                            <div className="col-md-4">
                                <label className="form-label fw-medium">Quantity</label>
                                <input
                                    type="number"
                                    className="form-control"
                                    onChange={(e) => setAddIngredient({
                                        ...addIngredient,
                                        quantity: e.target.value

                                    })}
                                />
                            </div>
                            <div className="col-md-2 text-end fw-medium">
                                <button className="btn btn-outline-danger mt-4" > &times; </button>
                            </div>
                        </div>

                        <button className="btn btn-outline-primary w-100" onClick={newIngredientAdd}>
                            + Add Ingredient
                        </button>
                    </div>
                </div>

                <div className="card shadow-none "  >
                    <div className="card-body">
                        <h4 className='fw-semibold'>Instructions</h4>
                        <p className="text-muted mb-4 ">Step-by-step cooking instructions</p>


                        <div className=" div-content row align-items-center mb-3">
                            <div className="col-1 text-center">
                                <span className="badge bg-secondary">1</span>
                            </div>
                            <div className="col-9">
                                <textarea
                                    className="textarea form-control"
                                    rows="3"
                                    placeholder='Step 1: Describe the first step of your recipe...'

                                />
                            </div>
                            <div className=" button col-1 text-center ">
                                <button className="btn btn-outline-danger pr-2" > &times; </button>
                            </div>
                        </div>

                        <button className="btn btn-outline-primary w-100" >
                            + Add Step
                        </button>
                    </div>
                </div>

                <div className="card p-4 shadow-none mt-4 mb-4" >
                    <div className="d-flex gap-4 justify-content-end align-item-center p-3">
                        <button className="btn btn-outline-dark " style={{ width: "160px", height: "46px" }} onClick={() => navigate(-1)}>
                            Cancel
                        </button>
                        <button className="btn btn-outline-dark " style={{ width: "160px", height: "46px" }} onClick={() => navigate('/')}>
                            Publish Recipes
                        </button>
                    </div>
                </div>

                </div>

            </div>

        </>

    );
};

export default RecipeForm





