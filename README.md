# Vocabulary – Từ mới mỗi ngày

Web app học từ tiếng Anh (B1–B2): mỗi ngày một từ mới, bấm vào để xem câu ví dụ, từ trái nghĩa, các dạng từ, có nút loa đọc phát âm (bình thường và chậm).

Link: https://bichngoc114f.github.io/Vocabulary/

## Các file
- `index.html` – toàn bộ app (giao diện, danh sách từ, code)
- `manifest.json`, `icon-*.png` – để "Thêm vào MH chính" thành app có icon
- `vi-du.js` – thêm 8 câu ví dụ và 1 đoạn hội thoại cho mỗi từ (sửa trực tiếp được)
- `sw.js` – lưu app để mở được khi không có mạng

Thêm/sửa từ: sửa danh sách từ trong `index.html`. Khi đổi file, tăng số phiên bản `tu-moi-v1` trong `sw.js` để iPad tải bản mới.
