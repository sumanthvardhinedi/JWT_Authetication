import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
// import { useCookies } from "react-cookie";
import { ToastContainer, toast } from "react-toastify";

export default function Login() {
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
      const { data } = await axios.post("http://localhost:5000/api/login", 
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
      <h2>Login to your Account</h2>
      <form onSubmit={(e) => handleSubmit(e)}>
        <div>
          <label htmlFor="email">Email</label>
          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={(e) =>
              setValues({ ...values, [e.target.name]: e.target.value })
            }
          />
        </div>
        <div>
          <label htmlFor="password">Password</label>
          <input
            type="password"
            placeholder="Password"
            name="password"
            onChange={(e) =>
              setValues({ ...values, [e.target.name]: e.target.value })
            }
          />
        </div>
        <button type="submit">Submit</button>
        <span>
          Don't have an account ?<Link to="/register"> Register </Link>
        </span>
      </form>
      <ToastContainer />
    </div>
  );
}

