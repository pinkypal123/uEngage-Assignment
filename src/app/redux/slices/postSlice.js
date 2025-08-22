// app/redux/slices/postSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// ✅ Fetch posts from API
export const fetchPosts = createAsyncThunk("posts/fetchPosts", async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  return res.json();
});



const postSlice = createSlice({
  name: "posts",
  initialState: {
    list: [],
    loading: false,
    userFilter: null, // we will use this to filter by userId
    selectedPost: null, // for modal
  },
  reducers: {
    setUserFilter: (state, action) => {
      state.userFilter = action.payload;
    },
    setSelectedPost: (state, action) => {
      state.selectedPost = action.payload; // store the clicked post
    },
    clearSelectedPost: (state) => {
      state.selectedPost = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchPosts.rejected, (state) => {
        state.loading = false;
      });
  },
});

export const { setUserFilter, setSelectedPost, clearSelectedPost } =
  postSlice.actions;
export default postSlice.reducer;
