// import  React, {useEffect} from "react";
// import { useNavigate } from "react-router-dom";
// import { useCookies } from "react-cookie";
// import { ToastContainer,toast } from "react-toastify";
// import axios from "axios";
// export default function App() {
//   const navigate = useNavigate();

//   const [cookies, setCookie, removeCookie] = useCookies([]);
//   useEffect(() => {
//     const verifyUser=async()=>{
//       if(!cookies.jwt){
//         navigate("/login"); 
//   }else{
//     const {data} = await axios.post("http://localhost:5000",{}, {withCredentials:true});

//     if(!data.status){
//       removeCookie("jwt");
//       navigate("/login");
//     }else toast('HI ${data.user}', {theme:"dark"});}
//   }
// }
//   const logOut =() =>{
//     navigate("/login");
//   }
//   return (
//     <div className="private">
//       <h1>super secret page</h1>
//       <button onClick={logOut}>Logout</button>
//       <ToastContainer/>
      
//       </div>
//   );
// }





import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useCookies } from "react-cookie";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";

export default function Secret() {
  const navigate = useNavigate();
  const [cookies, setCookie, removeCookie] = useCookies([]);
  useEffect(() => {
    const verifyUser = async () => {
      if (!cookies.jwt) {
        navigate("/login");
      } else {
        const { data } = await axios.post(
          "http://localhost:4000",
          {},
          {
            withCredentials: true,
          }
        );
        if (!data.status) {
          removeCookie("jwt");
          navigate("/login");
        } else
          toast(`Hi ${data.user} 🦄`, {
            theme: "dark",
          });
      }
    };
    verifyUser();
  }, [cookies, navigate, removeCookie]);

  const logOut = () => {
    removeCookie("jwt");
    navigate("/login");
  };
  return (
    <>
      <div className="private">
        <h1>Super Secret Page</h1>
        <button onClick={logOut}>Log out</button>
      </div>
      <ToastContainer />
    </>
  );
}