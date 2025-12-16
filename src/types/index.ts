// API Response wrapper
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

// Paginated response
export interface PagedResponse<T> {
  content: T[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
  last: boolean;
}

// Auth types
export interface AuthRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  fullName: string;
}

export interface AuthResponse {
  accessToken: string;
  tokenType: string;
}

// User types (from JWT token - no separate endpoint found)
export interface User {
  id: number;
  email: string;
  fullName: string;
  roles: string[];
}

// Product types
export interface ProductDto {
  id: number;
  name: string;
  description: string;
  price: number;
  stock: number;
  imageUrl: string;
  categoryId: number;
  categoryName: string;
}

export interface ProductFilterRequest {
  keyword?: string;
  categoryId?: number;
  minPrice?: number;
  maxPrice?: number;
  page?: number;
  size?: number;
  sortBy?: string;
  sortDir?: string;
}

// Category types
export interface CategoryDto {
  id: number;
  name: string;
  description: string;
}

// Cart types
export interface AddToCartRequest {
  productId: number;
  quantity: number;
}

export interface CartItemDto {
  id: number;
  productId: number;
  productName: string;
  quantity: number;
  stock: number;
}

// Address types
export interface AddressRequest {
  fullName: string;
  phone: string;
  province: string;
  district: string;
  ward: string;
  street: string;
  defaultAddress?: boolean;
}

export interface AddressResponse {
  id: number;
  fullName: string;
  phone: string;
  province: string;
  district: string;
  ward: string;
  street: string;
  defaultAddress: boolean;
}

// Order types
export interface OrderItemResponse {
  productId: number;
  productName: string;
  quantity: number;
  price: number;
}

export interface OrderResponse {
  id: number;
  totalAmount: number;
  status: string;
  createdAt: string;
  paymentStatus: string;
  paymentMethod: string;
  paidAt: string | null;
  items: OrderItemResponse[];
}

export interface PaymentRequest {
  method: string; // COD, BANK_TRANSFER, VNPAY, MOMO
}

// Wishlist types
export interface WishlistResponse {
  productId: number;
  name: string;
  imageUrl: string;
  description: string;
  categoryName: string;
  price: string;
}

// Review types
export interface ReviewRequest {
  rating: number; // 1-5
  comment?: string;
}

export interface ReviewResponse {
  id: number;
  userId: number;
  userEmail: string;
  userFullName: string;
  productId: number;
  rating: number;
  comment: string;
  createdAt: string;
  updatedAt: string;
}

export interface ProductRatingSummary {
  productId: number;
  averageRating: number;
  totalReviews: number;
}

// Admin Analytics types
export interface RevenueOverviewDto {
  totalRevenue: number;
  totalOrders: number;
  totalPaidOrders: number;
  totalPendingOrders: number;
}

export interface DailyRevenueDto {
  date: string; // LocalDate as ISO string
  revenue: number;
  orderCount: number;
}

export interface MonthlyRevenueDto {
  year: number;
  month: number; // 1-12
  revenue: number;
  orderCount: number;
}

// Inventory types (Admin only)
export interface InventoryAdjustRequest {
  quantity: number; // positive to add, negative to subtract
  reason?: string;
}

export interface InventoryHistoryResponse {
  id: number;
  productId: number;
  quantity: number;
  type: string; // ADJUSTMENT, SALE, etc.
  reason?: string;
  createdAt: string;
}

