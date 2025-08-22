"use client";

import { fetchPosts,setUserFilter, setSelectedPost,clearSelectedPost,} from "@/app/redux/slices/postSlice";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";


export default function PostsPage() {
  const dispatch = useDispatch();
  const { list, loading, userFilter, selectedPost } = useSelector(
    (state) => state.posts
  );

  // Fetch posts
  useEffect(() => {
    dispatch(fetchPosts());
  }, [dispatch]);

  // ✅ Filter posts by user
  const filteredPosts = userFilter
    ? list.filter((post) => post.userId === Number(userFilter))
    : list;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Users Posts</h1>

      {/* Filter by user */}
      <select
        className="border p-2 rounded mb-4"
        value={userFilter || ""}
        onChange={(e) => dispatch(setUserFilter(e.target.value))}
      >
        <option value="">All Users</option>
        {[...new Set(list.map((p) => p.userId))].map((id) => (
          <option key={id} value={id}>
            User {id}
          </option>
        ))}
      </select>

      {/* Loading */}
      {loading && <p>Loading posts...</p>}

      {/* Posts List */}
      <div className="grid gap-4">
        {filteredPosts.map((post) => (
          <div
            key={post.id}
            className="border p-4 rounded shadow hover:bg-gray-50 cursor-pointer"
            onClick={() => dispatch(setSelectedPost(post))}
          >
            <h2 className="font-bold">{post.title}</h2>
            <p className="text-gray-600">
              {post.body.slice(0, 50)}... {/* ✅ Truncate content */}
            </p>
          </div>
        ))}
      </div>

      {/* ✅ Modal for post details */}
      {selectedPost && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-6 rounded shadow max-w-md w-full">
            <h2 className="font-bold text-xl mb-2">{selectedPost.title}</h2>
            <p className="text-gray-700 mb-4">{selectedPost.body}</p>
            <button
              onClick={() => dispatch(clearSelectedPost())}
              className="px-4 py-2 bg-blue-600 text-white rounded"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
