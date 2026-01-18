import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import { toast } from "react-toastify";
import axios from "axios";
import Particles from "../components/Particles";

const Login = () => {
  const [currentState, setCurrentState] = useState("Login");
  const { token, setToken, navigate, backendUrl } =
    useContext(ShopContext);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    try {
      if (currentState === "Sign up") {
        const response = await axios.post(
          backendUrl + "/api/user/register",
          { name, email, password }
        );

        if (response.data.success) {
          setToken(response.data.token);
          localStorage.setItem("token", response.data.token);
        } else {
          toast.error(response.data.message);
        }
      } else {
        const response = await axios.post(
          backendUrl + "/api/user/login",
          { email, password }
        );

        if (response.data.success) {
          setToken(response.data.token);
          localStorage.setItem("token", response.data.token);
        } else {
          toast.error(response.data.message);
        }
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const clearInputs = () => {
    setName("");
    setEmail("");
    setPassword("");
  };

  const changeState = (state) => { 
    clearInputs();
    setCurrentState(state);
  }

  useEffect(() => {
    if (token) {
      navigate("/");
    }
  }, [token]);

  return (
    <section className="bg-black min-h-screen flex items-center justify-center px-6">
      <div className="absolute inset-0 z-20 pointer-events-none">
              <Particles
                particleColors={["#ffffff", "#ffffff"]}
                particleCount={120}
                particleSpread={10}
                speed={0.1}
                particleBaseSize={80}
                moveParticlesOnHover={true}
                alphaParticles={false}
                disableRotation={false}
              />
            </div>
      <form
        onSubmit={onSubmitHandler}
        className="w-full max-w-md bg-[#0d0d0d] border border-white/10 rounded-2xl p-8 space-y-6"
      >
        {/* Header */}
        <div className="text-center">
          <p className="text-xs tracking-[0.35em] uppercase text-gray-500 mb-3">
            Account
          </p>
          <h1 className="text-3xl font-semibold text-white">
            {currentState === "Login" ? "Welcome Back" : "Create Account"}
          </h1>
          <p className="text-sm text-gray-400 mt-2">
            {currentState === "Login"
              ? "Sign in to continue shopping"
              : "Join us for a premium shopping experience"}
          </p>
        </div>

        {/* Inputs */}
        {currentState === "Sign up" && (
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full bg-transparent border border-white/20 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 outline-none focus:border-white/40 transition"
          />
        )}

        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full bg-transparent border border-white/20 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 outline-none focus:border-white/40 transition"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="w-full bg-transparent border border-white/20 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 outline-none focus:border-white/40 transition"
        />

        {/* Actions */}
        <div className="flex justify-between text-xs text-gray-400 ml-2">
          

          {currentState === "Login" ? (
            <p
              onClick={() => changeState("Sign up")}
              className="hover:text-white cursor-pointer"
            >
              Create account
            </p>
          ) : (
            <p
              onClick={() => changeState("Login")}
              className="hover:text-white cursor-pointer"
            >
              Already have an account?
            </p>
          )}
        </div>

        {/* Button */}
        <button
          type="submit"
          className="w-full bg-white text-black py-3 rounded-xl text-sm font-medium hover:bg-gray-200 transition"
        >
          {currentState === "Login" ? "Sign In" : "Sign Up"}
        </button>
      </form>
    </section>
  );
};

export default Login;
