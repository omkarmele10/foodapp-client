import axios from "axios";

const baseURL = import.meta.env.VITE_API_URL || "https://foodapp-server-fs7m.onrender.com";

const axiosPublic = axios.create({
  baseURL,
});


const useAxiosPublic = () => {
  return axiosPublic;
}


export default useAxiosPublic;