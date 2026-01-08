import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface BlogState {
  searchQuery: string;
  selectedTags: string[];
  currentPage: number;
  pageSize: number;
}

const initialState: BlogState = {
  searchQuery: '',
  selectedTags: [],
  currentPage: 1,
  pageSize: 10,
};

const blogSlice = createSlice({
  name: 'blog',
  initialState,
  reducers: {
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
      state.currentPage = 1; // Reset to first page on new search
    },
    toggleTag: (state, action: PayloadAction<string>) => {
      const tag = action.payload;
      const index = state.selectedTags.indexOf(tag);
      if (index >= 0) {
        state.selectedTags.splice(index, 1);
      } else {
        state.selectedTags.push(tag);
      }
      state.currentPage = 1; // Reset to first page when changing tags
    },
    setPage: (state, action: PayloadAction<number>) => {
      state.currentPage = action.payload;
    },
    clearFilters: (state) => {
      state.searchQuery = '';
      state.selectedTags = [];
      state.currentPage = 1;
    },
  },
});

export const { setSearchQuery, toggleTag, setPage, clearFilters } = blogSlice.actions;
export default blogSlice.reducer;
