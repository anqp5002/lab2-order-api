# Lab 2 - RESTful API Quản lý Đơn hàng (Orders)

Backend với Node.js & Express

## Mô tả dự án

RESTful API quản lý đơn hàng (CRUD) được xây dựng bằng **Node.js**, **Express** và **MongoDB Atlas**. API hỗ trợ đầy đủ các thao tác tạo, đọc, cập nhật, xóa đơn hàng cùng các tính năng mở rộng như lọc, tìm kiếm và sắp xếp.

## Công nghệ sử dụng

- **Runtime:** Node.js (>= 18)
- **Framework:** Express.js
- **Database:** MongoDB Atlas (Mongoose ODM)
- **Logging:** Morgan
- **Dev tool:** Nodemon

## Cấu trúc thư mục

```
lab2-order-api/
├── controllers/
│   └── orderController.js    # Xử lý logic nghiệp vụ
├── models/
│   └── Order.js              # Schema đơn hàng (Mongoose)
├── routes/
│   └── orderRoutes.js        # Định nghĩa các route API
├── .env                      # Biến môi trường (không push lên Git)
├── .gitignore
├── package.json
├── server.js                 # Entry point - khởi chạy server
└── README.md
```

## Cách chạy dự án (Local)

### 1. Clone repo

```bash
git clone https://github.com/anqp5002/lab2-order-api.git
cd lab2-order-api
```

### 2. Cài đặt dependencies

```bash
npm install
```

### 3. Tạo file `.env`

```env
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/orderDB?retryWrites=true&w=majority
PORT=5000
```

### 4. Chạy server

```bash
npm run dev     # Chế độ development (có hot-reload)
npm start       # Chế độ production
```

Server sẽ chạy tại: `http://localhost:5000`

## Deploy (Render.com)

**Live URL:** [https://lab2-order-api-fmk7.onrender.com](https://lab2-order-api-fmk7.onrender.com)

> Lưu ý: Free Tier — Lần truy cập đầu tiên có thể mất 30-60 giây để khởi động.

## API Endpoints

### Base URL

- **Local:** `http://localhost:5000`
- **Production:** `https://lab2-order-api-fmk7.onrender.com`

### CRUD cơ bản

| Method | Endpoint | Mô tả |
|--------|----------|-------|
| `GET` | `/api/orders` | Lấy toàn bộ đơn hàng |
| `GET` | `/api/orders/:id` | Lấy đơn hàng theo ID |
| `POST` | `/api/orders` | Tạo đơn hàng mới |
| `PUT` | `/api/orders/:id` | Cập nhật đơn hàng |
| `DELETE` | `/api/orders/:id` | Xóa đơn hàng |

### Tính năng mở rộng

| Method | Endpoint | Mô tả |
|--------|----------|-------|
| `GET` | `/api/orders?status=pending` | Lọc theo trạng thái |
| `GET` | `/api/orders?sort=asc` | Sắp xếp theo tổng tiền (asc/desc) |
| `GET` | `/api/orders/search?name=Nguyen` | Tìm kiếm theo tên khách hàng |

## Kiểm thử với Postman

### 1. Tạo đơn hàng mới (POST)

**URL:** `POST /api/orders`

```json
{
  "customerName": "Nguyen Van A",
  "customerEmail": "vana@email.com",
  "items": [
    { "productName": "Laptop Dell XPS", "quantity": 1, "unitPrice": 25000000 },
    { "productName": "Chuot Logitech", "quantity": 2, "unitPrice": 500000 }
  ],
  "totalAmount": 26000000
}
```

### 2. Cập nhật trạng thái (PUT)

**URL:** `PUT /api/orders/<_id>`

```json
{
  "status": "confirmed"
}
```

### 3. Các trạng thái hợp lệ

`pending` -> `confirmed` -> `shipped` -> `delivered` -> `cancelled`

## Tính năng nổi bật

- CRUD đầy đủ — Tạo, đọc, cập nhật, xóa đơn hàng
- Validation nâng cao — Kiểm tra `totalAmount` = tổng (quantity x unitPrice)
- Response chuẩn hóa — Format `{ success, data, message }`
- Lọc và tìm kiếm — Filter theo status, search theo tên, sort theo giá
- Logging — Morgan middleware ghi log request
