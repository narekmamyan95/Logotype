import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import postsService from '../../services/postsService';

export const fetchPosts = createAsyncThunk('posts/fetchPosts', async () => {
    return await postsService.getPosts();
});

const initialState = {
    items: [],
    status: 'idle',
    error: null,
};

export const postsSlice = createSlice({
    name: 'posts',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchPosts.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(fetchPosts.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.items = action.payload.map((item, index) => ({
                    ...item,
                    id: `${item.title}-${index}`
                }));
            })
            .addCase(fetchPosts.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.error.message;
            });
    },
});

export default postsSlice.reducer;
