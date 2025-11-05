import { createSlice } from '@reduxjs/toolkit';
import { getUser, getUserRepos } from './userThunks';

const initialState = {
  data: null,
  repos: [],
  loading: false,
  fetchingRepos: false,
  error: null,
  repoError: null
};

const usersSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    resetUser: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      .addCase(getUser.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.data = null
      })
      .addCase(getUser.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(getUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.data = null
      })

      .addCase(getUserRepos.pending, (state) => {
        state.fetchingRepos = true;
        state.repoError = null;
        state.repos = []
      })
      .addCase(getUserRepos.fulfilled, (state, action) => {
        state.fetchingRepos = false;
        state.repos = action.payload;
        state.repoError = false;
      })
      .addCase(getUserRepos.rejected, (state, action) => {
        state.fetchingRepos = false;
        state.repoError = action.payload;
        state.repos = []
      });
  },
});

export const { resetUser } = usersSlice.actions;
export default usersSlice.reducer;