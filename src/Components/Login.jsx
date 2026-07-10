import { useForm } from "react-hook-form"
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FaGoogle } from "react-icons/fa";
import { useState } from "react";
import axios from "axios";
import useAxiosPublic from '../hook/useAxiosPublic';
import useAuth from '../hook/useAuth';

const Login = () => {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm()

    const axiosPublic = useAxiosPublic();
    const { signUpWithGmail, login } = useAuth();
    const [errorMessage, setErrorMessage] = useState("");

    const location = useLocation()
    const navigate = useNavigate()
    const from = location.state?.from?.pathname || "/";

    const onSubmit = (data) => {
        const email = data.email
        const password = data.password

        login(email, password)
            .then((result) => {
                const userInfo = {
                    name: result?.user?.displayName || data.name,
                    email: data.email,
                }
                navigate('/', { replace: true })
                axiosPublic.post("/users", userInfo)
                  .catch((error) => {
                    console.error("Failed to save user to backend:", error);
                });
            })
            .catch(() => {
                setErrorMessage("Provide correct email & password")
            })
    }

    const handleRegister = () => {
        signUpWithGmail().then((result) => {
            const userInfo = {
                name: result?.user?.displayName,
                email: result?.user?.email,
            }
            navigate("/", { replace: true });
            axiosPublic.post("/users", userInfo)
                .catch((error) => {
                    console.error("Failed to save Google user to backend:", error);
                });
        })
            .catch((error) => console.log(error));
    }

    return (
        <div className="min-h-screen flex items-center justify-center  bg-base-100 px-4 py-10">
            <div className="w-full max-w-md rounded-3xl  p-8 shadow-xl border border-gray-600 bg-base-200">
                <h3 className="text-3xl font-bold text-center mb-6">Login</h3>
                <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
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
                    </div>

                    <div className="form-control w-full">
                        <label className="label">
                            <span className="label-text">Password</span>
                        </label>
                        <input
                            type="password"
                            placeholder="password"
                            className="input input-bordered w-full"
                            {...register("password", { required: true })}
                        />
                        <label className="label">
                            <span className="label-text-alt text-gray-500">
                                Forgot password?
                            </span>
                        </label>
                    </div>

                    {errorMessage && (
                        <p className="text-red-500 text-sm">{errorMessage}</p>
                    )}

                    <div>
                        <input
                            type="submit"
                            className="btn w-full bg-blue-500 hover:bg-blue text-white"
                            value="Login"
                        />
                    </div>
                </form>

                <div className="flex items-center gap-3 my-6">
                    <hr className="flex-1 border-slate-300" />
                    <span className="text-sm text-slate-500">Or continue with</span>
                    <hr className="flex-1 border-slate-300" />
                </div>

                <button
                    className="btn btn-outline w-full  hover:bg-blue"
                    onClick={handleRegister}
                >
                    <div className="flex items-center justify-center gap-5">
                        <FaGoogle />
                        <span>Sign in with Google</span>
                    </div>
                </button>

                <p className="text-center text-sm text-slate-500 mt-6">
                    Don't have an account?{' '}
                    <Link to="/signup" className="text-blue underline">
                        Signup Now
                    </Link>
                </p>
            </div>
        </div>
    )
}
export default Login
