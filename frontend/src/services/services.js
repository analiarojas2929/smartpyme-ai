import api from './api'

export const authService = {
  async register(userData) {
    const response = await api.post('/api/auth/register', userData)
    return response.data
  },

  async login(credentials) {
    const response = await api.post('/api/auth/login', credentials)
    return response.data
  },

  async getCurrentUser() {
    const response = await api.get('/api/auth/me')
    return response.data
  }
}

export const businessService = {
  async getAll() {
    const response = await api.get('/api/businesses')
    return response.data
  },

  async getById(id) {
    const response = await api.get(`/api/businesses/${id}`)
    return response.data
  },

  async create(businessData) {
    const response = await api.post('/api/businesses', businessData)
    return response.data
  },

  async update(id, businessData) {
    const response = await api.put(`/api/businesses/${id}`, businessData)
    return response.data
  },

  async delete(id) {
    await api.delete(`/api/businesses/${id}`)
  }
}

export const postService = {
  async generatePost(data) {
    const response = await api.post('/api/posts/generate', data)
    return response.data
  },

  async savePost(postData) {
    const response = await api.post('/api/posts', postData)
    return response.data
  },

  async getByBusiness(businessId) {
    const response = await api.get(`/api/posts/business/${businessId}`)
    return response.data
  },

  async delete(id) {
    await api.delete(`/api/posts/${id}`)
  }
}

export const productService = {
  async getByBusiness(businessId) {
    const response = await api.get(`/api/products/business/${businessId}`)
    return response.data
  },

  async create(productData) {
    const response = await api.post('/api/products', productData)
    return response.data
  },

  async update(id, productData) {
    const response = await api.put(`/api/products/${id}`, productData)
    return response.data
  },

  async delete(id) {
    await api.delete(`/api/products/${id}`)
  }
}

export const orderService = {
  async getByBusiness(businessId, statusFilter = '') {
    const params = statusFilter ? `?status_filter=${statusFilter}` : ''
    const response = await api.get(`/api/orders/business/${businessId}${params}`)
    return response.data
  },

  async create(orderData) {
    const response = await api.post('/api/orders/', orderData)
    return response.data
  },

  async updateStatus(id, status) {
    const response = await api.patch(`/api/orders/${id}`, { status })
    return response.data
  },

  async delete(id) {
    await api.delete(`/api/orders/${id}`)
  }
}
