import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { FaGoogle, FaApple, FaFacebook } from "react-icons/fa";
import { AuthContext } from "../contexts/AuthProvider";
import useAxiosPublic from "../hook/useAxiosPublic";
import { notify } from "./ToastNotification";

const Signup = () => {
  const { signUpWithGmail, createUser, updateUserProfile } = useContext(AuthContext);
  const axiosPublic = useAxiosPublic();
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    setErrorMessage("");
    const email = data.email;
    const password = data.password;
    createUser(email, password)
      .then((result) => {
        updateUserProfile(data.name, data.photoURL).then(() => {
          notify("success", "Account created successfully");
          navigate("/", { replace: true });
          const userInfo = {
            name: data.name,
            email: data.email,
          };
          axiosPublic.post("/users", userInfo).catch((error) => {
            console.error("Failed to save user to backend:", error);
          });
        });
      })
      .catch((error) => {
        setErrorMessage(error.message);
      });
  };

  const handleRegister = () => {
    signUpWithGmail()
      .then((result) => {
        notify("success", "Signed in with Google");
        navigate("/", { replace: true });
        const userInfo = {
          name: result?.user?.displayName,
          email: result?.user?.email,
        };
        axiosPublic.post("/users", userInfo).catch((error) => {
          console.error("Failed to save Google user to backend:", error);
        });
      })
      .catch((error) => console.log(error));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-100 px-4 py-25">
      <div className="w-full max-w-md rounded-3xl p-8 shadow-xl border border-gray-600 bg-base-200">
        <h3 className="text-3xl font-bold text-center mb-6">Signup</h3>

        <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
          <div className="form-control w-full">
            <label className="label">
              <span className="label-text">Name</span>
            </label>
            <input
              type="text"
              placeholder="name"
              className="input input-bordered w-full"
              {...register("name", { required: true })}
            />
            {errors.name && <p className="text-red-500 text-sm mt-1">Name is required</p>}
          </div>

          <div className="form-control w-full">
            <label className="label">
              <span className="label-text">Email</span>
            </label>
            <input
              type="email"
              placeholder="email"
              className="input input-bordered w-full"
              {...register("email", { required: true })}
            />
            {errors.email && <p className="text-red-500 text-sm mt-1">Email is required</p>}
          </div>

          <div className="form-control w-full">
            <label className="label">
              <span className="label-text">Password</span>
            </label>
            <input
              type="password"
              placeholder="password"
              className="input input-bordered w-full"
              {...register("password", { required: true, minLength: 6 })}
            />
            {errors.password && <p className="text-red-500 text-sm mt-1">Password must be at least 6 characters</p>}
          </div>

          {errorMessage && <p className="text-red-500 text-sm">{errorMessage}</p>}

          <div>
            <input
              type="submit"
              className="btn w-full bg-blue-500 hover:bg-blue text-white"
              value="Signup"
            />
          </div>
        </form>

        <div className="flex items-center gap-3 my-6">
          <hr className="flex-1 border-slate-300" />
          <span className="text-sm text-slate-500">Or continue with</span>
          <hr className="flex-1 border-slate-300" />
        </div>

        <button
          className="btn btn-outline w-full hover:bg-blue"
          onClick={handleRegister}
        >
          <div className="flex items-center justify-center gap-5">
            <FaGoogle />
            <span>Sign up with Google</span>
          </div>
        </button>

        <p className="text-center text-sm text-slate-500 mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-blue underline">
            Login Now
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;

