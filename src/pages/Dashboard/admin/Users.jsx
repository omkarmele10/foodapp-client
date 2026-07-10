import { useQuery } from "@tanstack/react-query";
import { FaTrashAlt, FaUser } from 'react-icons/fa';
import { notify } from "../../../Components/ToastNotification";
import useAxiosSecure from '../../../hook/useAxiosSecure';

const Users = () => {
    const axiosSecure = useAxiosSecure();
    const { refetch, data: users = [] } = useQuery({
        queryKey: ["users"],
        queryFn: async () => {
            const res = await axiosSecure.get('/users');
            return res.data;
        },
    })
    const handleMakeAdmin = (user) => {
        axiosSecure.patch(`/users/admin/${user._id}`).then((res) => {
            notify('success', `${user.name} is now admin`);
            refetch();
        }).catch((error) => {
            notify('error', error.message || 'Unable to update user role');
        });
    }
    const handleDeleteUser = (user) => {
        axiosSecure.delete(`/users/${user._id}`).then((res) => {
            notify('success', `${user.name} is now Deleted`);
            refetch();
        }).catch((error) => {
            notify('error', error.message || 'Unable to delete user');
        });
    };

    return (
        <div>
            <div>
                <div className="flex items-center justify-between m-4 ">
                    <h5 className="text-3xl">All Users</h5>
                    <h5>Total Users  : {users.length}</h5>
                </div>
                {/* users table  */}
                <div>
                    <div className="overflow-x-auto">
                        <table className="table md:w-[870px]">
                            {/* head */}
                            <thead className="bg-green rounded-lg">
                                <tr>
                                    <th></th>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Role</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {/* row 1 */}
                                {
                                    users.map((user, index) => (
                                        // console.log(user)
                                        <tr key={index}>
                                            <td>{index + 1}</td>
                                            <td>{user.name}</td>
                                            <td>{user.email}</td>
                                            <td>{user.role === 'admin' ? (
                                                "Admin") : (
                                                <button
                                                    onClick={() => handleMakeAdmin(user)}
                                                    className="btn btn-xs btn-circle bg-green text-white"
                                                >
                                                    <FaUser />
                                                </button>
                                            )}
                                            </td>
                                            <td>
                                                <button
                                                    onClick={() => handleDeleteUser(user)}
                                                    className="btn btn-xs bg-red-500 hover:bg-red-800"><FaTrashAlt /> </button>
                                            </td>
                                        </tr>
                                    ))
                                }
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default Users