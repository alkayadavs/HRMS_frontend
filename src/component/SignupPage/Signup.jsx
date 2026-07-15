import axios from "axios";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
let baseUrl = import.meta.env.VITE_BASE_URL;

export default function Signup() {
  const [formData, setFormData] = useState({});
  const [error, setError] = useState({});
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((s) => ({ ...s, [name]: value }));
  };

  const validateForm = (data) => {
    const error = {};

    if (!data.name?.trim()) {
      error.name = "Name is required";
    }

    if (!data.email?.trim()) {
      error.email = "Email is required";
    }

    if (!data.password) {
      error.password = "Password is required";
    }

    if (!data.confirmPassword) {
      error.confirmPassword = "Confirm password is required";
    }

    if (
      data.password &&
      data.confirmPassword &&
      data.password !== data.confirmPassword
    ) {
      error.wrongpassword = "Password and confirm password do not match";
    }else{
      handleSignup(formData)

      console.log("I am handle signup")
    }

    return error;
  };

  const handleSignup = (formData) => {
    axios
      .post(`${baseUrl}/signup`, formData)
      .then((res) => {
        console.log(res)
        let { success, message, token } = res.data;
        console.log("full res", res.data);
        if (success) {
          alert("user created");
          console.log("Token", token);
          localStorage.setItem("auth_token", token);
          navigate("/panel");
        }
      })
      .catch((err) => {
        console.log(err.response.data);
        alert(err.response.data.message);
      });
    setError(error);
  };
  if (Object.keys(error).length === 0) {
  }

  const handleSubmit = () => {
    const formError = validateForm(formData);
    setError(formError);

    if (Object.keys(formError).length === 0) {
      console.log("api data", formData);
    }
  };


  return (
    <div className="grid grid-cols-3 gap-6 min-h-screen">
      <div />

      <div className="flex justify-center items-center">
        <div className="w-[400px] h-[500px] border rounded-md shadow-xl flex flex-col">
          <h1 className="text-center font-bold text-2xl pt-5">Signup</h1>

          {/* Form Section */}
          <div className="flex-1 p-8 space-y-4">
            <div>
              <label className="font-bold text-sm block mb-1">Name</label>
              <input
                className="w-full border rounded-md h-10 px-2"
                name="name"
                type="text"
                placeholder="Enter name"
                onChange={handleChange}
              />
              <p>{error.name}</p>
            </div>

            <div>
              <label className="font-bold text-sm block mb-1">Email</label>
              <input
                className="w-full border rounded-md h-10 px-2"
                name="email"
                type="email"
                placeholder="Enter email"
                onChange={handleChange}
              />
              <p>{error.email}</p>
            </div>

            <div>
              <label className="font-bold text-sm block mb-1">Password</label>
              <input
                className="w-full border rounded-md h-10 px-2"
                name="password"
                type="password"
                placeholder="Enter password"
                onChange={handleChange}
              />
              <p>{error.password}</p>
            </div>

            <div>
              <label className="font-bold text-sm block mb-1">
                Confirm Password
              </label>
              <input
                className="w-full border rounded-md h-10 px-2"
                name="confirmpassword"
                type="password"
                placeholder="Confirm password"
                onChange={handleChange}
              />
              <p>{error.confirmpassword || error.wrongpassword}</p>
            </div>



{/* role */}
<div>
  <label className="font-bold text-sm block mb-1">
    Role
  </label>
  <select
    className="w-full border rounded-md h-10 px-2"
    name="role"
    onChange={handleChange}
    defaultValue=""
  >
    <option value="" disabled>
      Select Role
    </option>
    <option value="Admin">Admin</option>
    <option value="Employee">Employee</option>
  </select>
  <p className="text-red-500 text-sm">{error.role}</p>
</div>

          </div>

          {/* Bottom Section */}
          <div className="p-8 pt-0">
            <button
              onClick={handleSubmit}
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

      <div />
    </div>
  );
}
