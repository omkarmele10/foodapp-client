import useAuth from './useAuth';
import useAxiosSecure from './useAxiosSecure';
import { useQuery } from '@tanstack/react-query';

const useAdmin = () => {

    const { user } = useAuth();
    const axiosSecure = useAxiosSecure();
    const { refetch, data: isAdmin, isPending: isAdminLoading } = useQuery({
        queryKey: ['users', 'isAdmin', user?.email],
        enabled: !!user?.email,
        queryFn: async () => {
            const res = await axiosSecure.get(`users/admin/${user.email}`)
            return res.data?.admin
        },
    })

    return [isAdmin, isAdminLoading]
}
export default useAdmin