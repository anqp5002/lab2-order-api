# Kịch bản Test Postman - Lab 2: API Quản lý Đơn hàng

> **Base URL:** `http://localhost:5000/api/orders`

---

## 📌 Kịch bản 1: Tạo đơn hàng hợp lệ

- **Method:** `POST`
- **URL:** `http://localhost:5000/api/orders`
- **Headers:** `Content-Type: application/json`
- **Body (raw JSON):**

```json
{
  "customerName": "Nguyen Van A",
  "customerEmail": "nguyenvana@gmail.com",
  "items": [
    {
      "productName": "Laptop Dell XPS 15",
      "quantity": 1,
      "unitPrice": 25000000
    },
    {
      "productName": "Chuột Logitech MX Master 3",
      "quantity": 2,
      "unitPrice": 1500000
    }
  ],
  "totalAmount": 28000000
}
```

- **Expected Response (201):**

```json
{
  "success": true,
  "data": {
    "_id": "...",
    "customerName": "Nguyen Van A",
    "customerEmail": "nguyenvana@gmail.com",
    "items": [
      {
        "productName": "Laptop Dell XPS 15",
        "quantity": 1,
        "unitPrice": 25000000
      },
      {
        "productName": "Chuột Logitech MX Master 3",
        "quantity": 2,
        "unitPrice": 1500000
      }
    ],
    "totalAmount": 28000000,
    "status": "pending",
    "createdAt": "2026-04-20T...",
    "__v": 0
  },
  "message": "Tạo đơn hàng mới thành công"
}
```

---

## 📌 Kịch bản 2: Tạo đơn hàng thứ 2 (để test lọc/sắp xếp)

- **Method:** `POST`
- **URL:** `http://localhost:5000/api/orders`
- **Body (raw JSON):**

```json
{
  "customerName": "Tran Thi B",
  "customerEmail": "tranthib@gmail.com",
  "items": [
    {
      "productName": "iPhone 15 Pro Max",
      "quantity": 1,
      "unitPrice": 34990000
    }
  ],
  "totalAmount": 34990000,
  "status": "confirmed"
}
```

- **Expected Response (201):** Tương tự kịch bản 1, với data chứa đơn hàng mới.

---

## 📌 Kịch bản 3: Tạo đơn hàng thứ 3

- **Method:** `POST`
- **URL:** `http://localhost:5000/api/orders`
- **Body (raw JSON):**

```json
{
  "customerName": "Nguyen Thi C",
  "customerEmail": "nguyenthic@gmail.com",
  "items": [
    {
      "productName": "Bàn phím cơ Keychron K2",
      "quantity": 1,
      "unitPrice": 2200000
    },
    {
      "productName": "Tai nghe Sony WH-1000XM5",
      "quantity": 1,
      "unitPrice": 7500000
    }
  ],
  "totalAmount": 9700000,
  "status": "pending"
}
```

- **Expected Response (201):** Thành công, status = "pending".

---

## 📌 Kịch bản 4: Tạo đơn hàng sai totalAmount (❌ Lỗi 400)

- **Method:** `POST`
- **URL:** `http://localhost:5000/api/orders`
- **Body (raw JSON):**

```json
{
  "customerName": "Le Van D",
  "customerEmail": "levand@gmail.com",
  "items": [
    {
      "productName": "Samsung Galaxy S24 Ultra",
      "quantity": 1,
      "unitPrice": 30990000
    },
    {
      "productName": "Ốp lưng Samsung",
      "quantity": 2,
      "unitPrice": 350000
    }
  ],
  "totalAmount": 99999999
}
```

- **Expected Response (400):**

```json
{
  "success": false,
  "data": null,
  "message": "totalAmount không khớp! Bạn gửi: 99999999, giá trị đúng phải là: 31690000"
}
```

---

## 📌 Kịch bản 5: Lấy tất cả đơn hàng

- **Method:** `GET`
- **URL:** `http://localhost:5000/api/orders`
- **Expected Response (200):**

```json
{
  "success": true,
  "data": [
    { "...đơn hàng 1..." },
    { "...đơn hàng 2..." },
    { "...đơn hàng 3..." }
  ],
  "message": "Lấy danh sách đơn hàng thành công (3 đơn hàng)"
}
```

---

## 📌 Kịch bản 6: Lấy đơn hàng theo ID

- **Method:** `GET`
- **URL:** `http://localhost:5000/api/orders/<THAY_BẰNG_ID_THẬT>`

> ⚠️ Copy `_id` từ response của kịch bản 1 và paste vào URL.

- **Expected Response (200):**

```json
{
  "success": true,
  "data": {
    "_id": "...",
    "customerName": "Nguyen Van A",
    "..."
  },
  "message": "Lấy thông tin đơn hàng thành công"
}
```

---

## 📌 Kịch bản 7: Lấy đơn hàng với ID không tồn tại (❌ Lỗi 404)

- **Method:** `GET`
- **URL:** `http://localhost:5000/api/orders/6631a1b2c3d4e5f6a7b8c9d0`
- **Expected Response (404):**

```json
{
  "success": false,
  "data": null,
  "message": "Không tìm thấy đơn hàng với ID: 6631a1b2c3d4e5f6a7b8c9d0"
}
```

---

## 📌 Kịch bản 8: Cập nhật trạng thái đơn hàng

- **Method:** `PUT`
- **URL:** `http://localhost:5000/api/orders/<THAY_BẰNG_ID_THẬT>`
- **Body (raw JSON):**

```json
{
  "status": "shipped"
}
```

- **Expected Response (200):**

```json
{
  "success": true,
  "data": {
    "_id": "...",
    "customerName": "Nguyen Van A",
    "status": "shipped",
    "..."
  },
  "message": "Cập nhật đơn hàng thành công"
}
```

---

## 📌 Kịch bản 9: Cập nhật thông tin khách hàng

- **Method:** `PUT`
- **URL:** `http://localhost:5000/api/orders/<THAY_BẰNG_ID_THẬT>`
- **Body (raw JSON):**

```json
{
  "customerName": "Nguyen Van A (Updated)",
  "customerEmail": "updated_email@gmail.com"
}
```

- **Expected Response (200):** Thành công với data chứa thông tin đã cập nhật.

---

## 📌 Kịch bản 10: Lọc đơn hàng theo trạng thái

- **Method:** `GET`
- **URL:** `http://localhost:5000/api/orders?status=pending`
- **Expected Response (200):**

```json
{
  "success": true,
  "data": [
    { "...chỉ các đơn hàng có status = pending..." }
  ],
  "message": "Lấy danh sách đơn hàng thành công (X đơn hàng)"
}
```

---

## 📌 Kịch bản 11: Tìm kiếm theo tên khách hàng

- **Method:** `GET`
- **URL:** `http://localhost:5000/api/orders/search?name=Nguyen`
- **Expected Response (200):**

```json
{
  "success": true,
  "data": [
    { "customerName": "Nguyen Van A (Updated)", "..." },
    { "customerName": "Nguyen Thi C", "..." }
  ],
  "message": "Tìm thấy 2 đơn hàng với tên khách hàng chứa \"Nguyen\""
}
```

---

## 📌 Kịch bản 12: Sắp xếp theo tổng tiền (tăng dần)

- **Method:** `GET`
- **URL:** `http://localhost:5000/api/orders?sort=asc`
- **Expected Response (200):** Danh sách đơn hàng sắp xếp theo `totalAmount` từ thấp đến cao.

---

## 📌 Kịch bản 13: Sắp xếp theo tổng tiền (giảm dần)

- **Method:** `GET`
- **URL:** `http://localhost:5000/api/orders?sort=desc`
- **Expected Response (200):** Danh sách đơn hàng sắp xếp theo `totalAmount` từ cao đến thấp.

---

## 📌 Kịch bản 14: Kết hợp lọc + sắp xếp

- **Method:** `GET`
- **URL:** `http://localhost:5000/api/orders?status=pending&sort=desc`
- **Expected Response (200):** Chỉ các đơn hàng `pending`, sắp xếp theo `totalAmount` giảm dần.

---

## 📌 Kịch bản 15: Xóa đơn hàng

- **Method:** `DELETE`
- **URL:** `http://localhost:5000/api/orders/<THAY_BẰNG_ID_THẬT>`
- **Expected Response (200):**

```json
{
  "success": true,
  "data": {
    "_id": "...",
    "customerName": "...",
    "..."
  },
  "message": "Xóa đơn hàng thành công"
}
```

---

## 📌 Kịch bản 16: Xóa đơn hàng đã bị xóa (❌ Lỗi 404)

- **Method:** `DELETE`
- **URL:** `http://localhost:5000/api/orders/<ID_VỪA_XÓA_Ở_TRÊN>`
- **Expected Response (404):**

```json
{
  "success": false,
  "data": null,
  "message": "Không tìm thấy đơn hàng với ID: ..."
}
```

---

## 📝 Thứ tự thực hiện khuyến nghị

1. ✅ Kịch bản 1, 2, 3 → Tạo 3 đơn hàng trước
2. ✅ Kịch bản 4 → Test validation sai totalAmount
3. ✅ Kịch bản 5 → Xem tất cả đơn hàng
4. ✅ Kịch bản 6, 7 → Test lấy theo ID (đúng & sai)
5. ✅ Kịch bản 8, 9 → Test cập nhật
6. ✅ Kịch bản 10, 11, 12, 13, 14 → Test lọc, tìm kiếm, sắp xếp
7. ✅ Kịch bản 15, 16 → Test xóa
