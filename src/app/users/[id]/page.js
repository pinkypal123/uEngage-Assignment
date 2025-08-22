
"use client";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams,useRouter } from "next/navigation";
import { fetchUsers } from "@/app/redux/slices/userSlices";
import { FiArrowLeft } from "react-icons/fi"; 
export default function UserDetailPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
   const router = useRouter();
  const { list, loading } = useSelector((state) => state.users);
  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);
  if (loading) return <p className="text-center text-lg">Loading user...</p>;

  const user = list.find((u) => u.id === Number(id));
  if (!user) {
    return <p className="text-center text-red-500">User not found!</p>;
  }

  return (
  <div className="flex items-center justify-center min-h-screen bg-gray-100">
  <div className="p-6 max-w-2xl w-full bg-white shadow-lg rounded-xl">
    <button
          onClick={() => router.push("/users")}
          className="flex items-center gap-2 text-gray-600 hover:text-blue-600 mb-4"
        >
          <FiArrowLeft size={20} />
          <span>Back</span>
        </button>
    <h1 className="text-3xl font-bold mb-4 text-center">{user.name}</h1>
    <div className="space-y-3">
      <p>
        <span className="font-semibold">Email:</span> {user.email}
      </p>
      <p>
        <span className="font-semibold">Phone:</span> {user.phone}
      </p>
      <p>
        <span className="font-semibold">Website:</span>{" "}
        <a
          href={`http://${user.website}`}
          target="_blank"
          className="text-blue-600 hover:underline"
        >
          {user.website}
        </a>
      </p>
      <div>
        <h2 className="font-semibold">Address:</h2>
        <p>
          {user.address.suite}, {user.address.street}, {user.address.city} -{" "}
          {user.address.zipcode}
        </p>
      </div>
      <div>
        <h2 className="font-semibold">Company:</h2>
        <p>{user.company.name}</p>
        <p className="italic">{user.company.catchPhrase}</p>
      </div>
    </div>
  </div>
</div>
  );
}
