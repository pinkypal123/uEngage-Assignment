"use client";

import { useEffect,useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers,setSearchTerm } from "../redux/slices/userSlices";
import { TiEye } from "react-icons/ti";
import ReactPaginate from "react-paginate";
import Link from "next/link";
export default function UsersPage() {
  const dispatch = useDispatch();
  const { list, loading, searchTerm } = useSelector((state) => state.users);
  // ✅ Pagination state
  const [currentPage, setCurrentPage] = useState(0);
  const usersPerPage = 10; // show 5 users per page

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  const filteredUsers = list.filter((user) =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

    // ✅ Pagination logic
  const pageCount = Math.ceil(filteredUsers.length / usersPerPage);
  const start = currentPage * usersPerPage;
  const currentUsers = filteredUsers.slice(start, start + usersPerPage);

  const handlePageClick = ({ selected }) => {
    setCurrentPage(selected);
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Users List</h1>

      {/* Search Box */}
      <input
        type="text"
        placeholder="Search by name..."
        className="border p-2 rounded w-full md:w-1/3 mb-4"
        value={searchTerm}
        onChange={(e) => dispatch(setSearchTerm(e.target.value))}
      />

      {/* Loading State */}
      {loading && <p>Loading users...</p>}

      {/* Table Layout */}
      <table className="min-w-full bg-white border rounded shadow">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2 border">Name</th>
            <th className="p-2 border">Email</th>
            <th className="p-2 border">Phone</th>
            <th className="p-2 border">Company</th>
            <th className="p-2 border">Action</th>
          </tr>
        </thead>
        <tbody>
          {currentUsers.map((user) => (
            <tr key={user.id} className="hover:bg-gray-100">
              <td className="p-2 border">{user.name}</td>
              <td className="p-2 border">{user.email}</td>
              <td className="p-2 border">{user.phone}</td>
              <td className="p-2 border">{user.company.name}</td>
             
              <td className="p-5 lg:p-2 border flex justify-center items-center cursor-pointer">  <Link href={`users/${user.id}`}><TiEye size={22} /></Link></td>
             
            </tr>
          ))}
        </tbody>
      </table>

       {/* ✅ Pagination Controls */}
      <div className="flex justify-center mt-4">
        <ReactPaginate
          previousLabel={"← Prev"}
          nextLabel={"Next →"}
          pageCount={pageCount}
          onPageChange={handlePageClick}
          containerClassName={"flex gap-2"}
          pageClassName={
            "px-3 py-1 border rounded hover:bg-gray-200 cursor-pointer"
          }
          activeClassName={"bg-blue-500 text-white"}
          previousClassName={"px-3 py-1 border rounded hover:bg-gray-200"}
          nextClassName={"px-3 py-1 border rounded hover:bg-gray-200"}
          disabledClassName={"opacity-50 cursor-not-allowed"}
        />
      </div>
      {/* <PostsPage/> */}
    </div>
  );
}
