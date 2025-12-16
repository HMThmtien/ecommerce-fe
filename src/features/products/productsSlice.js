import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { productService } from '../../services/productService'

// Lấy list
export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async (params, thunkAPI) => {
    try {
      const data = await productService.getProducts(params)
      return data
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data?.message || error.message)
    }
  }
)

// Tạo mới
export const createProduct = createAsyncThunk(
  'products/createProduct',
  async (payload, thunkAPI) => {
    try {
      const data = await productService.createProduct(payload)
      return data
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data?.message || error.message)
    }
  }
)

// Cập nhật
export const updateProduct = createAsyncThunk(
  'products/updateProduct',
  async ({ id, data: payload }, thunkAPI) => {
    try {
      const data = await productService.updateProduct(id, payload)
      return data
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data?.message || error.message)
    }
  }
)

// Xóa
export const deleteProduct = createAsyncThunk(
  'products/deleteProduct',
  async (id, thunkAPI) => {
    try {
      await productService.deleteProduct(id)
      return id
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data?.message || error.message)
    }
  }
)

const productsSlice = createSlice({
  name: 'products',
  initialState: {
    items: [],
    status: 'idle',
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // LIST
      .addCase(fetchProducts.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = 'succeeded'
        // Backend trả ApiResponse<PagedResponse>: { content, totalElements, ... }
        // Nếu API trả thẳng array thì fallback về action.payload
        state.items = action.payload?.content || action.payload || []
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload
      })
      // CREATE
      .addCase(createProduct.fulfilled, (state, action) => {
        state.items.push(action.payload)
      })
      // UPDATE
      .addCase(updateProduct.fulfilled, (state, action) => {
        const idx = state.items.findIndex((p) => p.id === action.payload.id)
        if (idx !== -1) state.items[idx] = action.payload
      })
      // DELETE
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.items = state.items.filter((p) => p.id !== action.payload)
      })
  },
})

export default productsSlice.reducer
