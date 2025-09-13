import { useNavigate } from "react-router-dom";
import image1 from "../src/Images/img-1.webp"
import './LoginPage.css'

function LoginPage() {
  const navigate = useNavigate()
  return (
    <>
      <div className="d-flex" style={{ height: "100vh", backgroundColor: "#f2f4f8ff" }}>

        <div className="image-content">
          <img src={image1} alt="" style={{ height: "100%", width: "100%", objectFit: "cover" }} />
        </div>


        <div className=" user-content d-flex  justify-content-center align-items-center">
          <form style={{ width: "80%" }}>

            <h1 style={{ textAlign: "center", color: "black" }} className="mb-4">LOGIN PAGE</h1>

            <div className="mb-4" >
              <input

                className="border"
                style={{ height: 50, width: "100%", borderRadius: "6px", padding: "10px", }}
                type="email"
                name="email"
                placeholder="Enter your email"
              />
            </div>

            <div className="mb-4" >
              <input
                style={{ height: 50, width: "100%", borderRadius: "6px", padding: "10px", }}
                type="password"
                name="password"
                className="border"
                placeholder="Enter your password"
              />
            </div>

            <button onClick={() => navigate('/')} className="btn btn-light w-100 border mb-4 " style={{ height: 50, width: "100%", borderRadius: "6px", padding: "10px", }}>Login</button>
            <div className="text-center">
              <a href="/register" style={{ color: "black", marginTop: "10px" }} >
                Don't have an account?
              </a>
            </div>
          </form>
        </div>
      </div>

    </>
  );
}

export default LoginPage;

