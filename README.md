# Hướng dẫn Ăn bổ sung cho trẻ từ 6 đến 23 tháng tuổi (Mobile Web)

Trang web tĩnh (Static Web App) tối ưu cho tra cứu nhanh trên điện thoại di động, xây dựng dựa trên tài liệu chuyên môn chính thức:
> **"Hướng dẫn ăn bổ sung cho trẻ em từ 6 tháng tuổi đến 23 tháng tuổi"**  
> Ban hành kèm theo **Quyết định số 318/QĐ-BYT ngày 30 tháng 01 năm 2026** của Bộ trưởng Bộ Y tế (Viện Dinh dưỡng biên soạn).

## Tính năng nổi bật (Tối ưu cho Điện thoại)
- **Tìm kiếm tức thì không dấu & có dấu:** Gõ `mat ong`, `di ung`, `9 thang`, `tru dong`, `gia do`, `bieng an`... ra kết quả ngay lập tức.
- **Tra cứu theo 5 mốc tháng tuổi (Bảng 8):** `6 tháng`, `7–8 tháng`, `9–11 tháng`, `12–18 tháng`, `19–23 tháng` với định lượng gam/ml thực phẩm sống sạch cho từng bữa, độ thô, kỹ năng răng miệng và tâm vận động.
- **Công cụ tương tác trực tiếp:**
  - Đánh giá **Đa dạng thực phẩm tối thiểu (MDD ≥ 5/8 nhóm)** & **Chế độ ăn chấp nhận tối thiểu (MAD)**.
  - Máy tính **Nhu cầu nước theo cân nặng & tháng tuổi**.
  - Checklist **6 dấu hiệu trẻ sẵn sàng ăn bổ sung**.
- **Hướng dẫn Chế biến & ATTP:** 5 bước nấu bột/cháo, kiểm tra độ đặc trên thìa, mẹo làm loãng bằng giá đỗ, hạn bảo quản ngăn mát (4 ngày) & trữ đông -18°C (7 ngày), danh mục thực phẩm cần tránh.
- **Xử trí vấn đề thường gặp & Cẩm nang CBYT:** Biếng ăn, dị ứng/sốc phản vệ, chăm sóc trẻ ốm & tăng trưởng bù 2 tuần sau ốm, Bảng 1–4 nhu cầu Năng lượng/Protein/Lipid/12 Vi chất, 8 chỉ số đánh giá cộng đồng của WHO.

## Cách đưa lên GitHub Pages (Chạy ngay không cần Build)

1. Tạo một Repository mới trên GitHub (ví dụ: `an-bo-sung-byt`).
2. Đẩy toàn bộ các tệp trong thư mục này lên nhánh `main`:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Huong dan an bo sung 318/QD-BYT"
   git branch -M main
   git remote add origin https://github.com/<ten-tai-khoan>/<ten-repo>.git
   git push -u origin main
   ```
3. Trên GitHub, vào **Settings** → **Pages** → tại mục **Build and deployment**:
   - **Source**: chọn `Deploy from a branch`
   - **Branch**: chọn `main` và thư mục `/ (root)` → bấm **Save**.
4. Sau 30–60 giây, trang web sẽ chạy tại `https://<ten-tai-khoan>.github.io/<ten-repo>/`. Trên điện thoại (iOS Safari / Android Chrome), có thể bấm **"Thêm vào màn hình chính" (Add to Home Screen)** để dùng như ứng dụng.
