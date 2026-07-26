import { useState, FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import api from "@/services/api";


export default function ForgotPassword() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);


  const submitHandler = async (e: FormEvent) => {

    e.preventDefault();

    setLoading(true);

    try {

      await api.post(
        "/auth/forgot-password",
        {
          email
        }
      );


      localStorage.setItem(
        "resetEmail",
        email
      );


      toast.success(
        "OTP sent to your email"
      );


      navigate(
        "/reset-password"
      );


    } catch(error:any) {

      toast.error(
        error.response?.data?.message ||
        "Something went wrong"
      );

    } finally {

      setLoading(false);

    }

  };


  return (

    <div
      style={{
        minHeight:"100vh",
        display:"flex",
        alignItems:"center",
        justifyContent:"center",
        background:"#020617",
        padding:"20px"
      }}
    >


      <div
        style={{
          width:"100%",
          maxWidth:"420px",
          background:"#111827",
          padding:"32px",
          borderRadius:"20px",
          boxShadow:"0 20px 50px rgba(0,0,0,.4)"
        }}
      >


        <h1
          style={{
            color:"#ffffff",
            fontSize:"30px",
            fontWeight:"700",
            marginBottom:"10px"
          }}
        >
          Forgot Password
        </h1>


        <p
          style={{
            color:"#9ca3af",
            marginBottom:"25px"
          }}
        >
          Enter your email and receive OTP.
        </p>



        <form
          onSubmit={submitHandler}
        >


          <label
            style={{
              display:"block",
              color:"#ffffff",
              marginBottom:"8px"
            }}
          >
            Email
          </label>



          <input

            type="email"

            value={email}

            onChange={
              e=>setEmail(e.target.value)
            }

            placeholder="your@gmail.com"

            required


            style={{
              width:"100%",
              background:"#ffffff",
              color:"#000000",
              padding:"14px 16px",
              borderRadius:"12px",
              border:"none",
              outline:"none",
              fontSize:"16px",
              marginBottom:"20px"
            }}

          />




          <button

            disabled={loading}

            type="submit"

            style={{
              width:"100%",
              background:"#2563eb",
              color:"#ffffff",
              padding:"14px",
              borderRadius:"12px",
              border:"none",
              fontWeight:"700",
              fontSize:"16px",
              cursor:"pointer"
            }}

          >

            {
              loading
              ?
              "Sending..."
              :
              "Send OTP"
            }


          </button>



        </form>




        <Link

          to="/login"

          style={{
            display:"block",
            textAlign:"center",
            marginTop:"20px",
            color:"#60a5fa",
            textDecoration:"none"
          }}

        >
          Back to Login
        </Link>



      </div>


    </div>

  );

}