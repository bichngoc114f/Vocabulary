# Vocabulary – Từ mới mỗi ngày

Web app học từ tiếng Anh (B2): mỗi ngày một từ mới, bấm vào để xem câu ví dụ, từ trái nghĩa, các dạng từ, có nút loa đọc phát âm (bình thường và chậm).

Link: https://bichngoc114f.github.io/Vocabulary/

## Các file
- `index.html` – toàn bộ app (giao diện, danh sách từ, code)
- `manifest.json`, `icon-*.png` – để "Thêm vào MH chính" thành app có icon
- `cum-tu.js` – 30 cụm từ và mẫu câu B2 (nghĩa, cách dùng, 10 câu ví dụ, hội thoại, cách nói tương tự)
- `vi-du.js` – thêm 8 câu ví dụ và 1 đoạn hội thoại cho mỗi từ (sửa trực tiếp được)
- `sw.js` – lưu app để mở được khi không có mạng

Thêm/sửa từ: sửa danh sách từ trong `index.html`. Khi đổi file, tăng số phiên bản `tu-moi-vN` trong `sw.js` và số `?v=N` sau `vi-du.js`, `cum-tu.js` (trong `index.html` và `sw.js`) để iPad tải bản mới.
