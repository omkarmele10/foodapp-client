import { useQuery } from "@tanstack/react-query";
import React from "react";
import useAuth from "../../hook/useAuth";
import { Link } from "react-router-dom";
import { FaTrashAlt } from "react-icons/fa";

const Order = () => {
  const { user } = useAuth();
  // console.log(user?.email);
  const token = localStorage.getItem("access-token");

  const { refetch, data: orders = [] } = useQuery({
    queryKey: ["orders", user?.email],
    queryFn: async () => {
      const res = await fetch(
        `https://foodapp-server-fs7m.onrender.com/payments?email=${user?.email}`,
        {
          headers: {
            authorization: `Bearer ${token}`,
          },
        }
      );
      return res.json();
    },
  });
  // console.log(orders);
  const formatDate = (createdAt) => {
    const createdAtDate = new Date(createdAt);
    return createdAtDate.toLocaleDateString();
  };
  return (
    <div className="max-w-screen-2xl conatiner mx-auto px-4 overflow-x-auto md:px-30 py-12">
      <div className=" ">
        <div className="py-28 flex flex-col items-center justify-center">
          {/* content */}
          <div className=" text-center px-4 space-y-7">
            <h2 className="md:text-5xl text-4xl font-bold md:leading-snug leading-snug">
              Track your <span className="text-green"> All Orders</span>
            </h2>
          </div>
        </div>
      </div>

      {/* table */}
      <div>
        {orders.length > 0 ? (
          <div>
            <div className="">
              <div className="overflow-x-auto">
                <table className="table">
                  {/* head */}
                  <thead className="bg-green text-white rounded-sm">
                    <tr>
                      <th>#</th>
                      <th>Order Date</th>
                      <th>transitionId</th>
                      <th>Price</th>
                      <th>Status</th>
                      <th>Details</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((item, index) => (
                      <tr key={index}>
                        <td>{index + 1}</td>

                        <td className="font-medium">
                          {formatDate(item.createdAt)}
                        </td>
                        <td>{item.transitionId}</td>
                        <td>{item.price}</td>
                        <td>{item.status}</td>
                        {/* <td>${calculateTotalPrice(item).toFixed(2)}</td> */}
                        <td>
                          <Link to={`/order/${item._id}`} className="btn btn-sm border-none bg-blue-500">
                            more details
                          </Link>
                        </td>
                        <td>
                          <Link className=" text-red-500">
                            <FaTrashAlt />
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <hr />
          </div>
        ) : (
          ""
        )}
      </div>
    </div>
  );
};

export default Order;