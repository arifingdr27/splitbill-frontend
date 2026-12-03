import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { uploadReceiptImage, getUploadErrorMessage } from '../../api/receiptApi';

const initialState = {
  receiptData: null,
  loading: false,
  error: null,
  originalImageUrl: null,
  originalImageUrls: [],
};

export const uploadReceipt = createAsyncThunk(
  'receipt/uploadReceipt',
  async (images, { rejectWithValue }) => {
    try {
      return await uploadReceiptImage(images);
    } catch (error) {
      return rejectWithValue(getUploadErrorMessage(error));
    }
  }
);

const receiptSlice = createSlice({
  name: 'receipt',
  initialState,
  reducers: {
    clearReceiptData(state) {
      state.receiptData = null;
      state.error = null;
      state.originalImageUrl = null;
      state.originalImageUrls = [];
    },
    setOriginalImageUrl(state, action) {
      const url = action.payload || null;
      state.originalImageUrl = url;
      state.originalImageUrls = url ? [url] : [];
    },
    setOriginalImageUrls(state, action) {
      const urls = (Array.isArray(action.payload) ? action.payload : []).filter(
        Boolean
      );
      state.originalImageUrls = urls;
      state.originalImageUrl = urls[0] || null;
    },
    setEditedReceiptData(state, action) {
      state.receiptData = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(uploadReceipt.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(uploadReceipt.fulfilled, (state, action) => {
        state.loading = false;
        state.receiptData = action.payload;
        state.error = null;
      })
      .addCase(uploadReceipt.rejected, (state, action) => {
        state.loading = false;
        state.receiptData = null;
        state.error = action.payload || 'Gagal mengunggah resi. Silakan coba lagi.';
      });
  },
});

export const {
  clearReceiptData,
  setOriginalImageUrl,
  setOriginalImageUrls,
  setEditedReceiptData,
} = receiptSlice.actions;

export default receiptSlice.reducer;
