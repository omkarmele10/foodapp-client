
import { useContext } from "react"
import { useForm } from "react-hook-form"
import { AuthContext } from "../../contexts/AuthProvider"
import {  useLocation, useNavigate } from "react-router-dom";
import { notify } from "../../Components/ToastNotification"


const UpdateProfile = () => {
    const { updateUserProfile } = useContext(AuthContext);
    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
    } = useForm()

    const location = useLocation();
    const navigate = useNavigate();
    const from = location.state?.from?.pathname || "/";

    const onSubmit = (data) => {
        const name = data.name;
        const photo_URL = data.photo_URL;
        updateUserProfile(name, photo_URL)
            .then(() => {
                navigate("/");
                notify('success', 'Profile details updated');
            })
            .catch((error) => {
                notify('error', error.message)
            })
    }
    return (
        <div className="hero bg-base-200 min-h-screen">
            <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                <form className="card-body" onSubmit={handleSubmit(onSubmit)}>
                    <fieldset className="fieldset">
                        <label className="label">Enter Name</label>
                        <input type="name" className="input" placeholder="Name" required  {...register("name")} />

                        {/* <label className="label">Enter Photo URL</label>
                        <input type="text" className="input" placeholder="photo_URL" required  {...register("photo_URL")} /> */
                        }
                        <button className="btn btn-neutral mt-4 bg-blue">Save</button>
                    </fieldset>
                </form>
            </div>
        </div>
    )
}
export default UpdateProfile