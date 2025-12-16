# E-Commerce Frontend

Frontend application cho hệ thống E-Commerce sử dụng React + TypeScript.

## Tech Stack

- **React 18** + **TypeScript**
- **Vite** - Build tool
- **React Router** - Routing
- **TanStack Query (React Query)** - Data fetching & caching
- **Zustand** - State management (auth, cart, wishlist)
- **Axios** - HTTP client với interceptors
- **TailwindCSS** - Styling
- **React Hook Form** + **Zod** - Form validation
- **Sonner** - Toast notifications

## Cài đặt

```bash
npm install
```

## Cấu hình

Tạo file `.env` trong thư mục gốc:

```env
VITE_API_BASE_URL=http://localhost:8080
```

## Chạy ứng dụng

```bash
npm run dev
```

Ứng dụng sẽ chạy tại `http://localhost:5173`

## Build

```bash
npm run build
```

## Cấu trúc dự án

```
src/
  api/              # API clients (axios)
  components/       # React components
    common/         # Common components (Loading, ErrorState, etc.)
    layout/         # Layout components (Header, Footer, AppLayout)
    product/        # Product-related components
    ui/             # UI components (Button, Input, Card, etc.)
  pages/            # Page components
    Admin/          # Admin pages
  routes/           # Route components (PrivateRoute)
  store/            # Zustand stores
  types/            # TypeScript types
  utils/            # Utility functions
```

## Tính năng

### ✅ Đã hoàn thành

1. **Authentication**
   - Đăng nhập / Đăng ký
   - JWT token management
   - Protected routes

2. **Products**
   - Danh sách sản phẩm với pagination
   - Tìm kiếm và lọc (category, price)
   - Chi tiết sản phẩm
   - Đánh giá sản phẩm

3. **Cart & Checkout**
   - Thêm/sửa/xóa sản phẩm trong giỏ
   - Thanh toán với địa chỉ giao hàng
   - Quản lý đơn hàng

4. **Wishlist**
   - Thêm/xóa sản phẩm khỏi wishlist
   - Xem danh sách wishlist

5. **Address Management**
   - CRUD địa chỉ
   - Đặt địa chỉ mặc định

6. **Admin Dashboard**
   - Tổng quan doanh thu
   - Thống kê đơn hàng
   - Doanh thu theo tháng

## Lưu ý

- Backend API base URL được cấu hình trong `.env` file
- JWT token được lưu trong localStorage
- Tất cả API endpoints đã được map chính xác với backend controllers
- TypeScript types khớp với backend DTOs

## TODO

- [ ] Backend cần thêm endpoint `/api/users/me` để lấy thông tin user hiện tại
- [ ] Thêm tính năng upload ảnh sản phẩm (đã có API nhưng chưa implement UI)
- [ ] Thêm tính năng quản lý inventory cho admin
- [ ] Cải thiện UI/UX với skeleton loading states

