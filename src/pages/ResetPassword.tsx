import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const ResetPassword = () => {

  const navigate = useNavigate();

  const [email,setEmail] = useState("");
  const [otp,setOtp] = useState("");
  const [password,setPassword] = useState("");

  const [message,setMessage] = useState("");
  const [loading,setLoading] = useState(false);


  const handleReset = async(
    e:React.FormEvent
  )=>{

    e.preventDefault();

    try{

      setLoading(true);


      await axios.post(
        "http://localhost:5000/api/auth/reset-password",
        {
          email,
          otp,
          password
        }
      );


      setMessage(
        "Password updated successfully!"
      );


      setTimeout(()=>{

        navigate("/login");

      },1500);



    }catch(error:any){

      setMessage(
        error.response?.data?.message ||
        "Invalid OTP or expired OTP"
      );

    }
    finally{

      setLoading(false);

    }

  };



  return (

    <div style={{
      minHeight:"100vh",
      display:"flex",
      alignItems:"center",
      justifyContent:"center",
      background:"#0f172a"
    }}>


      <form
      onSubmit={handleReset}
      style={{
        width:"350px",
        background:"#1e293b",
        padding:"30px",
        borderRadius:"15px",
        color:"white"
      }}
      >


        <h2>
          Reset Password
        </h2>


        <input
        placeholder="Email"
        value={email}
        onChange={
          e=>setEmail(e.target.value)
        }
        style={{
          width:"100%",
          padding:"12px",
          margin:"10px 0"
        }}
        />


        <input
        placeholder="Enter OTP"
        value={otp}
        onChange={
          e=>setOtp(e.target.value)
        }
        style={{
          width:"100%",
          padding:"12px",
          margin:"10px 0"
        }}
        />


        <input
        type="password"
        placeholder="New Password"
        value={password}
        onChange={
          e=>setPassword(e.target.value)
        }
        style={{
          width:"100%",
          padding:"12px",
          margin:"10px 0"
        }}
        />


        <button
        disabled={loading}
        style={{
          width:"100%",
          padding:"12px",
          background:"#2563eb",
          color:"white",
          border:"none",
          borderRadius:"8px"
        }}
        >

        {
          loading
          ?
          "Updating..."
          :
          "Reset Password"
        }

        </button>


        <p>
          {message}
        </p>


      </form>


    </div>

  );

};


export default ResetPassword;