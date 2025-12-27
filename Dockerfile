# 1. Sử dụng Node.js bản 20 để fix lỗi version
FROM node:20-alpine

# 2. Tạo thư mục làm việc
WORKDIR /app

# 3. Copy file quản lý thư viện vào trước
COPY package.json package-lock.json ./

# 4. Cài đặt thư viện
RUN npm install

# 5. Copy toàn bộ code vào container
COPY . .

# 6. Build ứng dụng Next.js
# Sửa lỗi ENV: dùng dấu "="
ENV NEXT_TELEMETRY_DISABLED=1
RUN npm run build

# 7. Mở cổng 3000
EXPOSE 3000

# 8. Lệnh để chạy ứng dụng
CMD ["npm", "start"]