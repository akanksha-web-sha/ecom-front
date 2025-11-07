import { useState, useEffect } from "react";
import { GITHamburgerMenu } from "react";
import { Link, useNavigate } from "react-router";
import React from 'react';

import {toast } from 'react-toastify';
const Signup = () => {

  const navigate = useNavigate();

  async function registerUser(userData){
    try {
      const url = import.meta.env.VITE_BACKEND_HOST+"/user/signup";
      let response = await fetch(url, {
      method: "POST",
      body: JSON.stringify(userData),
      headers: {"content-type": "application/json"}  
      });

      if(!response.ok) {
        const error = await response.json();
        console.log(error);
        
        toast.error(JSON.stringify(error.error))
        throw new Error(JSON.stringify(error.error));
      }


      toast.success("Signed Up!");
      navigate("/login")
    } catch (error) {
      console.log(error.message);
    }
  }

  function formSubmitHandler(e){
      e.preventDefault();
      const name = e.target.name.value;
      const email = e.target.email.value;
      const password = e.target.password.value;
      const phone = e.target.phone.value;
      const userData = {name, email, phone, password};
      registerUser(userData);
  }
  return (
    <div className="text-black ">
     
      <section className="grid lg:grid-cols-2  justify-around gap-12  text-black  h-screen lg:p-12 p-4">
        <div
          className="text-gray-300 flex flex-col items-center justify-between flex-wrap text-7xl font-bold p-4 h-screen lg:h-auto"
          style={{
            backgroundImage: "url(./imageleft.jpg)",
            backgroundSize: "450px 70%",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            letterSpacing: "10px",
          }}
        >
          <p>NEW AGE</p>
          <p>REAL</p>
          <p>ATTIRE</p>
        </div>

        <div className="text-black max-w-[450px] flex flex-col m-auto">
          <article className=" px-4 flex flex-col">
            <Link to="/home1">HOME</Link>
            <h1 className="text-bold text-[30px]">welcome to </h1>

            <Link to={"/"} >
             
              <img className="h-24 text-black " src="./logo.svg" alt="nara" />
            </Link>
            <p className="text-sm mb-4">
              Today is a new day. Its your day. You style it. You shape it.Be
              the best version of yourself .
            </p>
            
            <form onSubmit={formSubmitHandler} className="w-full flex flex-col gap-2 text-sm">
              <label>Name</label>
              <input name="name" className=" border-[1px] border-gray-300 bg-[rgb(247,247,247)] p-2"></input>
              <label>Email Id</label>
              <input name="email" className=" border-[1px] border-gray-300 bg-[rgb(247,247,247)] p-2"></input>
              <label>Phone</label>
              <input name="phone" className=" border-[1px] border-gray-300 bg-[rgb(247,247,247)] p-2"></input>
              <label>Password</label>
              <input type="password" name="password" className=" border-[1px] border-gray-300 bg-[rgb(247,247,247)] p-2"></input>
         
              <p>
                By Signing up, I agree terms and conditions and Privacy Policy
              </p>
              <button className="w-[100%] p-2 bg-green-900 text-white ">
                Sign Up!
              </button>
            </form>

            <p className="text-center mt-[25px]">
              Already have an account ?{" "}
              <Link className="text-green-500" to="/login">
               Login.
              </Link>
            </p>
          </article>
        </div>
      </section>
    </div>
  );
};

export default Signup;
