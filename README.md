# 介護福祉士 合格ナビ — Web luyện thi 介護福祉士国家試験

Ứng dụng web tĩnh để luyện thi kỳ thi quốc gia 介護福祉士 (Certified Care Worker), dành cho người học tiếng Việt.
Không cần cài đặt, không cần mạng, không gửi dữ liệu ra ngoài.

## Cách dùng

- **Mở trực tiếp:** nhấp đúp `index.html` (Chrome / Edge / Safari / Firefox).
- **Hoặc chạy server cục bộ** (để dùng trên điện thoại cùng mạng Wi-Fi):
  ```sh
  python3 -m http.server 8000   # rồi mở http://localhost:8000
  ```
- Dữ liệu học (tiến độ, câu đã lưu, ghi chú, lịch sử thi) lưu trong **localStorage của trình duyệt** trên máy đó.
  Dùng **Cài đặt → Xuất file sao lưu** để chuyển sang máy khác.

## Deploy (GitHub Pages)

Repo đã có sẵn workflow [.github/workflows/pages.yml](.github/workflows/pages.yml): mỗi lần push lên `main`,
GitHub Actions sẽ kiểm tra dữ liệu, chạy toàn bộ test (cả test UI bằng Chrome) và **chỉ deploy khi test đạt**.

Thiết lập một lần: **Settings → Pages → Build and deployment → Source: “GitHub Actions”**.
Sau đó web có địa chỉ dạng `https://<tên-user>.github.io/<tên-repo>/`. Trên điện thoại có thể chọn
“Thêm vào màn hình chính” để dùng như một ứng dụng (có icon riêng).

## Tính năng

| Nhóm | Tính năng |
|---|---|
| Ngân hàng câu hỏi | 13 môn đúng cơ cấu đề thi (125 câu/11 nhóm môn), câu hỏi tình huống (事例) và câu tổng hợp (総合問題) |
| Hỗ trợ người Việt | Bản dịch tiếng Việt (luôn hiện / chạm để xem / tắt), furigana bật/tắt, lời giải Nhật + Việt, từ vựng kèm cách đọc, đọc câu hỏi bằng giọng tiếng Nhật |
| Luyện tập | Chọn môn, lọc (chưa làm / chưa vững / đang sai / đã lưu), số câu, thứ tự; đáp án + lời giải hiện ngay, lời giải **cho từng lựa chọn** |
| Đề chính thức 過去問 | **375 câu nguyên văn của kỳ 36〜38 ngay trong web** (furigana, dịch tiếng Việt, lời giải, hình trích từ PDF chính thức); làm trọn đề 125 câu theo thứ tự thật có bấm giờ (105 + 115 phút), chấm theo đáp án và điểm chuẩn chính thức (67/70/64), điểm theo môn, nhóm môn và phần A/B/C; luyện theo môn chỉ với đề cũ; hoặc tô phiếu trả lời khi làm trên giấy/PDF |
| Thi thử 模擬試験 | Đề 125 câu theo đúng phân bố môn, 220 phút, bảng câu hỏi, gắn cờ, tự nộp khi hết giờ, chấm theo tiêu chí ~60% + không nhóm môn nào 0 điểm; có bản rút gọn ½ và mini |
| Ôn tập | Lặp lại ngắt quãng (Leitner: 1→3→7→14→30 ngày), câu sai quay lại ngay, gợi ý môn yếu nhất |
| Công cụ học | Gạch bỏ lựa chọn (消去法), lưu câu ★, ghi chú riêng, tìm kiếm Nhật/Việt (không cần dấu), từ điển thuật ngữ + flashcard |
| Theo dõi | Đếm ngược ngày thi, mục tiêu mỗi ngày, chuỗi ngày học, biểu đồ điểm thi thử, lịch hoạt động, thống kê theo môn |
| Khác | Giao diện sáng/tối, 4 cỡ chữ, trộn đáp án, phím tắt (1–5, Enter, ←/→, T, R, B, F, S), dùng tốt trên điện thoại |

## Cấu trúc thư mục

```
index.html            trang chính (danh sách file câu hỏi được tools/build.mjs tự sinh)
manifest.webmanifest  thông tin ứng dụng khi “Thêm vào màn hình chính”
assets/               icon (SVG gốc + PNG 32/180/192/512)
.github/workflows/    CI: test + deploy GitHub Pages
css/style.css         giao diện
js/core.js            logic thuần (chấm điểm, tạo đề, lặp lại ngắt quãng, tìm kiếm) — test được bằng Node
js/app.js             giao diện / router
js/selftest.js        tự kiểm thử UI (chỉ chạy khi mở index.html?selftest=1, dùng vùng lưu trữ riêng)
data/subjects.js      định nghĩa 13 môn, số câu, 11 nhóm môn, phần A/B/C (thứ tự đề từ kỳ 38)
data/official_exams.js dữ liệu đề chính thức kỳ 36〜38: link đề, đáp án, phạm vi câu theo môn, điểm chuẩn
data/kakomon/raw/     nguyên văn đề chính thức (JSON) — chuẩn đối chiếu; data/questions/k36_*.js… = câu đề cũ + lời giải
data/kakomon/figures.js, assets/kakomon/  hình trích từ PDF chính thức (4 câu)
docs/KAKOMON_SPEC.md  quy tắc dữ liệu đề cũ (không sửa câu chữ)
docs/EXAM_TRENDS.md   phân tích xu hướng ra đề (chủ đề, cách đặt câu, độ dài tình huống)
data/questions/*.js   ngân hàng câu hỏi
docs/QUESTION_SPEC.md đặc tả định dạng câu hỏi
tools/validate.mjs    kiểm tra dữ liệu câu hỏi
tools/build.mjs       kiểm tra + cập nhật danh sách file câu hỏi trong index.html
tools/screenshot.sh   chụp màn hình các trang bằng Chrome headless
tests/                test (Node test runner + Chrome headless)
```

## Thêm / sửa câu hỏi

1. Viết theo `docs/QUESTION_SPEC.md` vào `data/questions/<môn>_<số>.js`.
2. `node tools/validate.mjs` — sửa đến khi `✓ OK`.
3. `node tools/build.mjs` — cập nhật `index.html`.

## Chạy test

```sh
npm test                  # = node --test tests/*.test.mjs — logic + dữ liệu + UI (UI cần Google Chrome; đặt CHROME_PATH nếu ở vị trí khác)
```

## Lưu ý

- **600 câu tự biên soạn** theo phạm vi ra đề (không sao chép đề thi).
- **375 câu đề chính thức (第36〜38回)** dùng theo 「過去問題利用にあたっての留意事項等」 của
  公益財団法人 社会福祉振興・試験センター (https://www.sssc.or.jp/pastissues/index.html): được dùng trong ứng dụng
  mà không cần xin phép, **giữ nguyên văn 100%** (validator đối chiếu từng ký tự với `data/kakomon/raw/`).
  Bản quyền đề thi thuộc 試験センター. **Lời giải, bản dịch, furigana và chức năng chấm điểm là của ứng dụng,
  không liên quan đến 試験センター.** Một số câu có thể không còn đúng do luật thay đổi (được ghi chú ⚠ trong app).
- Nội dung đã được kiểm tra chéo nhưng vẫn mang tính tham khảo — hãy đối chiếu giáo trình và thông tin chính thức.
- Mức điểm đỗ trong thi thử là mô phỏng (mặc định 60%, đổi được trong Cài đặt).
- Không dùng thư viện bên ngoài (không có vấn đề giấy phép của bên thứ ba).
