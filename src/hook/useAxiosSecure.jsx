import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import useAuth from './useAuth';



const baseURL = import.meta.env.VITE_API_URL || "https://foodapp-server-fs7m.onrender.com";

const axiosSecure = axios.create({
    baseURL
})
const useAxiosSecure = () => {
    const navigate = useNavigate()
    const { logOut } = useAuth();

    // Add a request interceptor
    axiosSecure.interceptors.request.use(
        function (config) {
            const token = localStorage.getItem("access-token")
            config.headers.authorization = `Bearer ${token}`
            return config;
        },
        function (error) {
            return Promise.reject(error);
        }
    );
    axiosSecure.interceptors.response.use(
        function (response) {

            return response;
        },
        async (error) => {
            const status = error.response.status;
            if (status === 401 || status === 403) {
                await logOut();
                navigate('/login');
            }
            return Promise.reject(error);
        }
    );
    return axiosSecure
}
export default useAxiosSecure