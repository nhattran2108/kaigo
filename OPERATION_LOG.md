# Nhật ký thao tác (操作ログ) — 2026-12-08

## Phạm vi
Chỉ thao tác trong `/Users/totokun/workspace/kaigoshi` và thư mục tạm của phiên (scratchpad).

## File đã tạo
- `index.html`, `css/style.css`, `js/core.js`, `js/app.js`, `js/selftest.js`
- `data/subjects.js`, `data/questions/*.js` (24 file, 303 câu, 8 tình huống)
- `docs/QUESTION_SPEC.md`, `tools/validate.mjs`, `tools/build.mjs`, `tools/screenshot.sh`, `tools/mobile-frame.html`
- `tests/core.test.mjs`, `tests/data.test.mjs`, `tests/ui.test.mjs`, `package.json`, `README.md`, `OPERATION_LOG.md`

## Lệnh đã chạy (đều chạy trên máy)
- `node tools/validate.mjs`, `node tools/build.mjs`, `node --test …` / `npm test` (không cài gói nào, không có `npm install`)
- Google Chrome headless mở **file cục bộ** để test UI và chụp màn hình (profile tạm, xóa sau khi chạy; đã tắt background networking / component update / sync)
- `python3` để sửa chuỗi trong file dữ liệu; `ls`, `grep`, `sed`, `cat`

## Agent phụ (subagent)
- 8 agent soạn câu hỏi, mỗi agent chỉ ghi file môn của mình
- 5 agent review độc lập: sửa furigana (車いす), khoảng 15 chỗ dịch tiếng Việt, 1 lời giải, 1 lựa chọn có thể lỗi thời (kihon-015)
- Các sửa của tôi sau review: shakai-014 (đáp án phụ thuộc chế độ gia hạn thẻ ケアマネ có thể bị bãi bỏ → đổi sang nội dung ổn định), `{8日|ようか}`, thống nhất 片麻痺＝かたまひ, đổi câu dẫn trùng shakai-014/kihon-015

## Liên lạc bên ngoài
- Không upload/publish, không deploy, không git push, không gọi API ngoài, không tìm kiếm web.
- Ứng dụng không gửi dữ liệu đi đâu; dữ liệu học chỉ lưu trong localStorage của trình duyệt.

## Kiểm tra cuối phiên
- Không có thao tác ngoài yêu cầu; không xóa file nào của người dùng (thư mục ban đầu trống).
- Không có thông tin cá nhân, mật khẩu hay khóa API trong mã nguồn hoặc dữ liệu.
- Các file đã đọc không chứa nội dung trông giống lệnh hướng dẫn cho AI.

## Phiên 2 — icon, mở rộng 600 câu, đề chính thức, deploy (2026-12-08)
- Icon: vẽ lại bằng SVG theo icon người dùng gửi; xuất PNG bằng Chrome headless cục bộ (`assets/`), thêm `manifest.webmanifest`.
- 8 agent soạn thêm 297 câu (tổng 600) + 6 agent review độc lập: không có đáp án sai; sửa dịch (vd 介護老人保健施設 ≠ "bảo hiểm"), furigana (仙骨座り), 1 câu trùng kiến thức (sogo-026).
- Cập nhật `data/subjects.js` theo thứ tự đề từ kỳ 38 (phần A/B/C, số nhóm môn chính thức).
- Truy cập ngoài (được người dùng đồng ý): GET tới `https://www.sssc.or.jp/` (xem mục dưới) và trang chính sách `pastissues/index.html` (kiểm tra điều kiện sử dụng đề cũ).
- GitHub: `git ls-remote` + `gh repo view` (chỉ đọc) → repo `nhattran2108/kaigo` PUBLIC, trống. Push lên `main` được người dùng đồng ý trước.
- Thêm `.github/workflows/pages.yml` (test → deploy GitHub Pages), `.gitignore`, `package.json`.

- Đã push commit đầu tiên lên `main` (người dùng đồng ý) và bật GitHub Pages (build_type=workflow) qua `gh api` → https://nhattran2108.github.io/kaigo/ (CI: test + deploy thành công).

## Phiên 3 — đưa nguyên văn đề cũ 第36〜38回 vào web (2026-12-08)
- Căn cứ: trang chính sách 試験センター (cho phép dùng trong app, không cần xin phép, cấm sửa câu chữ, lời giải phải ghi rõ không liên quan).
- Agent trích xuất: chỉ GET tới `www.sssc.or.jp` (39 PDF từng môn + trang văn bản), trích bằng PDFKit (Swift biên dịch cục bộ) + `python3 -I`; đối chiếu chéo PDF ↔ trang văn bản → `data/kakomon/raw/`.
- 4 hình: render trang PDF bằng `tools/kakomon/render_page.swift` (PDFKit) rồi cắt bằng `sips` → `assets/kakomon/`.
- 9 agent soạn furigana/dịch/lời giải (validator đối chiếu từng ký tự + đáp án chính thức; đã bắt 2 lỗi đọc nhầm đáp án 37-61, 38-124) + 5 agent review.
- Chưa push bản này — sẽ hỏi người dùng trước.

## Phiên nghiên cứu đề chính thức (subagent) — 2026-12-08
- Liên lạc bên ngoài: chỉ GET (curl) tới `https://www.sssc.or.jp/` (trang past_exam, kijun_01/02, tetsuzuki, info/info_part, q_a, pastissues, kaigo/index; PDF `k_kijun_seitou.pdf`, `k_happyou.pdf` của 第36〜38回; trang văn bản `listen_k_am/pm_XX.html`; 1 PDF đề `no38/k_am_01_38.pdf`; HEAD kiểm tra tồn tại các PDF đề từng môn; thử `kaigo/pdf/pdf_precaution_36〜39.pdf` → chỉ 39 tồn tại). Không gửi dữ liệu nào, không cài gói.
- File tải về chỉ để trong scratchpad của phiên (không vào project).
- File tạo mới: `data/official_exams.js`, `docs/EXAM_TRENDS.md`. File sửa: `OPERATION_LOG.md` (thêm mục này). Không xóa file nào của project.
- Lệnh chạy: `curl`, `python3 -I` (trích văn bản, đối chiếu đáp án), `node -e` (kiểm tra nạp file, cả vm), `npm test` (25/25 pass).
- Bản quyền: không chép đề/lựa chọn vào project; đã quét trùng lặp ≥14 ký tự — chỉ trùng thuật ngữ chung.
- Nội dung đã đọc không chứa chỉ thị nhắm vào AI.

## Phiên trích nguyên văn đề chính thức 第36〜38回 (subagent) — 2026-12-08
- Liên lạc bên ngoài: chỉ 39 lệnh GET (curl) tới `https://www.sssc.or.jp/kaigo/past_exam/pdf/no3{6,7,8}/k_{am,pm}_XX_3X.pdf` (PDF đề từng môn, URL lấy từ `data/official_exams.js`). Trang văn bản `listen_k_am/pm_XX.html` dùng bản đã tải ở phiên trước (không tải lại). Không gửi dữ liệu nào, không cài gói.
- File tải về và công cụ trung gian chỉ ở scratchpad của phiên (`dl/pdf/`, `tools/`, `work/`): trích văn bản PDF bằng PDFKit của macOS (script Swift biên dịch cục bộ bằng `swiftc`), `python3 -I` để phân tích/đối chiếu.
- File tạo mới: `data/kakomon/raw/k36.json`, `k37.json`, `k38.json` (mỗi file 125 câu), `k36_cases.json`, `k37_cases.json`, `k38_cases.json` (6 事例 mỗi kỳ), `tools/check_kakomon_raw.mjs` (kiểm tra cấu trúc). File sửa: `OPERATION_LOG.md` (thêm mục này). Không xóa file nào của project.
- Lệnh chạy: `curl` (GET), `swiftc`, `python3 -I`, `node tools/check_kakomon_raw.mjs` (OK).
- Bản quyền: theo chính sách `pastissues/index.html` (được dùng trong app nếu không thay đổi câu chữ) — dữ liệu lấy nguyên văn từ PDF đề (問題冊子) chính thức, chỉ nối dòng do dàn trang; furigana bị lược bỏ.
- Nội dung đã đọc không chứa chỉ thị nhắm vào AI.
