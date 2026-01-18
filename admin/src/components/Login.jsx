import React, { useState } from "react";
import axios from "axios";
import { backendUrl } from "../App";
import { toast } from "react-toastify";

const Login = ({ setToken }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onSubmitHandler = async (e) => {
    try {
      e.preventDefault();
      const response = await axios.post(backendUrl + "/api/user/admin", {
        email,
        password,
      });
      if (response.data.success) {
        setToken(response.data.token);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black px-4">
      <div className="w-full max-w-sm sm:max-w-md bg-[#0d0d0d] border border-white/10 rounded-2xl px-6 sm:px-8 py-8 sm:py-10">
        
        <h1 className="text-xl sm:text-2xl font-semibold text-white mb-6 text-center">
          Admin Login
        </h1>

        <form onSubmit={onSubmitHandler} className="space-y-4">
          <input
            type="email"
            required
            placeholder="Email address"
            className="
              w-full bg-black border border-white/10 rounded-lg
              px-4 py-3 text-sm sm:text-base text-white
              outline-none focus:border-white/30 transition
            "
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            required
            placeholder="Password"
            className="
              w-full bg-black border border-white/10 rounded-lg
              px-4 py-3 text-sm sm:text-base text-white
              outline-none focus:border-white/30 transition
            "
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            type="submit"
            className="
              w-full bg-white text-black py-3 rounded-full
              text-sm sm:text-base font-medium
              hover:bg-gray-200 transition
            "
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
