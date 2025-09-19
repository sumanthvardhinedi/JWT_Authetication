import React, { useState } from "react";
import { Link,useNavigate } from "react-router-dom";
import axios from "axios";
import { ToastContainer,toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function Register() {
  const navigate = useNavigate();
  const [values, setValues] = useState({
    email: "",
    password: "",
  });

  const generateError = (error) =>
    toast.error(error, {
      position: "bottom-right",
    });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
    const { data } = await axios.post("http://localhost:5000/api/register", 
      {
        email: values.email,
        password: values.password,
      },
      { withCredentials: true }
    );
      console.log(data);
      if(data){
        if(data.errors){
         const {email,password} = data.errors;

         if(email)
            generateError(email);
         else if(password)
            generateError(password);
        }else{
            navigate("/");
        }
      }
    //   toast.success("Registered successfully! 🎉");
    //   console.log(data);
      // maybe redirect to login or home page
    } catch (error) {
    //   toast.error("Something went wrong ❌");
      console.error(error);
    }
  };

  return (
    <div className="container">
      <h2>Register Account</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="email">Email</label>
          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={(e) =>
              setValues({ ...values, [e.target.name]: e.target.value })
            }
            required
          />
        </div>
        <div>
          <label htmlFor="password">Password</label>
          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={(e) =>
              setValues({ ...values, [e.target.name]: e.target.value })
            }
            required
          />
        </div>
        <button type="submit">Submit</button>
        <span>
          Already have an account? <Link to="/login">Login</Link>
        </span>
      </form>
      <ToastContainer />
    </div>
    
  );
}
