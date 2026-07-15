import axios from "axios";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
let baseUrl = import.meta.env.VITE_BASE_URL;
export default function Login() {
  let [loginData, setLoginData] = useState({});
  let [error, setError] = useState({});
  let navigate = useNavigate();

  let handelChange = (e) => {
    let { name, value } = e.target;
    setLoginData({ ...loginData, [name]: value });
  };

  // console.log(loginData);

  let handleSubmit = (event) => {
    console.log(loginData);
  };

  const handleLogin = (loginData) => {
    axios
      .post(`${baseUrl}/login`, loginData)
      .then((res) => {
        console.log(res);
        let { success, message, token, role, email } = res.data;
      

        if (role === "Employee") {
          alert(message);
          // localStorage.setItem("auth_token", token);
          localStorage.setItem("auth_token", token);
localStorage.setItem("empEmail", email);
          navigate("/employee");
          return;
        }

        alert(message);
        localStorage.setItem("auth_token", token);
        navigate("/panel");
      })
      .catch((err) => {
        console.log(err.response.data);
        alert(err.response.data.message);
      });
    setError(error);
  };
  if (Object.keys(error).length === 0) {
  }

  // validation
  let handleValidate = (loginData) => {
    let formError = {};

    if (!loginData.email) {
      formError.email = "Email is require";
    }
    if (!loginData.password) {
      formError.password = "password is require";
    }
    //  if(!loginData.confirmPassword){
    //   formError.confirmPassword= "confirmpassword is require"
    //  }
    //  if(
    //   loginData.password !== loginData.confirmPassword){
    //     formError.wrongPassword ="does not match password ";
    //   }
    if (Object.keys(formError).length === 0) {
      handleLogin(loginData);
      console.log("Api data", loginData);
    }

    console.log(formError);
    setError(formError);
  };

  let handelClick = () => {
    handleValidate(loginData);
    console.log(loginData);
  };
  // console.log(error.email)
  // console.log(error.password)
  // console.log(error.confirmPassword)

  return (
    <div className="grid grid-cols-3 gap-6 min-h-screen">
      <div></div>

      <div className="flex justify-center items-center">
        <div className="w-[400px] h-[500px] border rounded-md shadow-xl flex flex-col">
          <h1 className="text-center font-bold text-2xl pt-5">Login</h1>

          {/* Form Section */}
          <div className="flex-1 p-8 space-y-4">
            <div>
              <label className="font-bold text-sm block mb-1">Email</label>
              <input
                className="w-full border rounded-md h-10 px-2"
                name="email"
                type="email"
                placeholder="Enter email"
                onChange={handelChange}
              />
              {error.email && <p>{error.email}</p>}
            </div>

            <div>
              <label className="font-bold text-sm block mb-1">Password</label>
              <input
                className="w-full border rounded-md h-10 px-2"
                name="password"
                type="password"
                placeholder="Enter password"
                onChange={handelChange}
              />
              {error.password && <p>{error.password}</p>}
            </div>

            {/* <div>
              <label className="font-bold text-sm block mb-1">
                Confirm Password
              </label>
              <input
                className="w-full border rounded-md h-10 px-2"
                name="confirmPassword"
                type="password"
                placeholder="Confirm password"
                onChange={handelChange}
              />
              {error.confirmPassword &&(
              <p>{error.confirmPassword}</p>
              )}
           
            </div> */}
            <p>{error.wrongPassword}</p>
          </div>

          {/* Bottom Section */}
          <div className="p-8 pt-0">
            <button
              onSubmit={(e) => {
                e.preventDefault();
                handelClick();
              }}
              onClick={handelClick}
              className="w-full bg-blue-500 text-white h-10 rounded-md hover:bg-blue-600"
            >
              Submit
            </button>

            <div className="text-center mt-4">
              <Link to="/signup" className="text-blue-500 hover:underline">
                Don't have an account?
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div></div>
    </div>
  );
}
