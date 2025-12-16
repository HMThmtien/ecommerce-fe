import apiClient from './apiClient'

export const productService = {
  async getProducts(params) {
    // Backend trả ApiResponse<PagedResponse<ProductDto>>
    // => { message, data: { content, totalElements, ... } }
    const res = await apiClient.get('/api/products', { params })
    return res.data?.data || res.data
  },

  async getProductById(id) {
    const res = await apiClient.get(`/api/products/${id}`)
    return res.data?.data || res.data
  },

  async createProduct(payload) {
    const res = await apiClient.post('/api/products', payload)
    return res.data?.data || res.data
  },

  async updateProduct(id, payload) {
    const res = await apiClient.put(`/api/products/${id}`, payload)
    return res.data?.data || res.data
  },

  async deleteProduct(id) {
    await apiClient.delete(`/api/products/${id}`)
    return id
  },
}
