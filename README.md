# Software Roadmap · 60 tuần

Website tài liệu học tập tiếng Việt sử dụng **Astro + Starlight + Starlight Flexoki**. Nội dung được chuyển từ workbook `roadmap_60_tuan(1).xlsx` (sheet Ke_Hoach_Hang_Ngay, Lo_Trinh_60_Tuan, Theo_Doi_Thang, Theo_Doi_Quy, Tai_Lieu_Goc, Config).

## Nội dung

- 360 bài học (D001–D360), hai bài tập/buổi, 60 tuần, 15 tháng logic, 5 quý logic.
- Lịch 04/01/2027–26/02/2028, 6 buổi/tuần, 14 giờ/tuần, 840 giờ dự kiến.
- 60 mục tiêu/checkpoint tuần, 15 mini project, 5 dự án quý, Capstone (W57–W60 là phần của Q5).
- 19 sách/tài liệu chính thức và mục đọc theo từng ngày.
- Sidebar thu gọn theo quý / tháng / tuần / bài, tìm kiếm Starlight (Pagefind sau khi build), chuyển giao diện sáng/tối.
- Dashboard, bộ lọc bài học, trạng thái, giờ học thực tế, ghi chú và sao lưu/khôi phục tiến độ cá nhân bằng JSON.

## 1. Chạy trên máy

Cài Node.js 24 LTS (hoặc phiên bản tương thích với Astro theo package).

```sh
npm install
npm run dev
```

Mở địa chỉ in trong terminal. Theo mặc định, site dùng base `/system-software/` nên URL local là:

`http://localhost:4321/system-software`

URL có dấu `/` cuối (`/system-software/`) cũng hoạt động.

Kiểm tra trước khi publish:

```sh
npm test
npm run build
npm run preview
```

`dist/` là kết quả build tĩnh. Pagefind sẵn sàng trong bản build. Commit file `package-lock.json` được tạo bởi npm install để các lần build sau dùng đúng cây phụ thuộc.

## 2. Publish lên GitHub Pages

Repo đích được cấu hình trong `src/data/roadmap.json`:

- GitHub: https://github.com/QuangMinh1411/system-software
- URL web dự kiến: https://quangminh1411.github.io/system-software/

### Cách làm bằng Git

1. Giải nén ZIP. Mở thư mục `software-roadmap` (thư mục chứa package.json).
2. Tạo một repository public trên GitHub với tên `system-software` nếu chưa có. Nếu repo đã tồn tại, clone và tích hợp các file này vào repo; kiểm tra thay đổi trước khi commit, không ghi đè phần đang có.
3. Với repo mới, chạy các lệnh sau từ thư mục giải nén:

```sh
git init -b main
git add .
git commit -m "Add Astro Starlight learning roadmap"
git remote add origin https://github.com/QuangMinh1411/system-software.git
git push -u origin main
```

4. Vào repository trên GitHub → **Settings → Pages → Build and deployment → Source: GitHub Actions**.
5. Mở tab **Actions** → workflow **Deploy Astro to GitHub Pages**. Chạy **Run workflow** nếu lần push đầu đã xảy ra trước khi bật Pages.
6. Khi workflow thành công, mở URL ở trên. Các lần push vào main sau đó sẽ build + deploy lại.

### Cách làm không dùng Git CLI

Tạo repo, tải lên toàn bộ các tệp và thư mục trong `software-roadmap/`, bao gồm thư mục ẩn `.github/workflows/`. Nếu giao diện upload bỏ qua thư mục ẩn, hãy tạo file `.github/workflows/deploy.yml` trực tiếp trên GitHub và dán nội dung tương ứng. Sau đó làm bước Settings → Pages ở trên.

### Đổi tên repo

`astro.config.mjs` sử dụng biến `GITHUB_REPOSITORY` do Actions cung cấp, tự suy ra `site` và `base`. Với tài khoản/repo khác, workflow tự điều chỉnh. Khi không đặt `GITHUB_REPOSITORY` hoặc `ROADMAP_REPOSITORY`, base mặc định là `/system-software/` cho cả dev, build và preview. Link đọc/bài tập và link dự án vốn có trong Excel không tự đổi; sửa chúng trong JSON nếu cần. Khi chạy local có thể đặt `ROADMAP_REPOSITORY` để dùng base theo tên repo:

```sh
ROADMAP_REPOSITORY=QuangMinh1411/ten-repo-moi npm run dev
```

## 3. Cấu trúc dự án

```text
software-roadmap/
├── .github/workflows/deploy.yml
├── astro.config.mjs
├── package.json
├── scripts/
│   ├── generate-pages.mjs
│   ├── validate.mjs
│   └── progress.test.mjs
└── src/
    ├── content.config.ts
    ├── data/roadmap.json
    ├── lib/
    ├── components/
    ├── styles/roadmap.css
    └── content/docs/
        ├── index.mdx
        ├── tracker.mdx
        ├── roadmap.mdx
        ├── resources.mdx
        ├── projects.mdx
        ├── guide.md
        └── lessons/
            └── q1/
                ├── index.mdx
                └── m01/
                    ├── index.mdx
                    ├── w01.mdx
                    └── d001-...mdx
```

## 4. Cập nhật dữ liệu

`src/data/roadmap.json` là snapshot có cấu trúc từ Excel, chứa lessons, weeks, months, quarters, books, capstone và meta. Sửa nội dung ở đây. Mỗi bài học có id, ngày, chủ đề, nguồn đọc, hai bài tập, đường dẫn, giờ dự kiến/thực tế, trạng thái, cờ Publish và ghi chú. Giữ nguyên ID D001–D360 để tiến độ localStorage không mất liên kết.

Nếu sửa ngày, tiêu đề, slug hoặc cấu trúc, chạy:

```sh
npm run generate
npm test
```

Script generate ghi lại các file MDX tự sinh; không sửa guide.md. Nếu đổi slug, xóa file MDX cũ cùng ID trước khi commit. Không cần chạy generate khi chỉ đổi trạng thái/giờ/ghi chú trong JSON. Script validate được thiết kế cho snapshot 60 tuần hiện tại, bao gồm số lượng ban đầu 8 buổi hoàn thành, 20.3 giờ và 23 cờ publish; nếu cập nhật snapshot, chủ động sửa các mốc kiểm thử này cho phù hợp.

## 5. Dữ liệu, quyền riêng tư và giới hạn

- Website hiện xuất bản đủ 360 buổi để có thể khám phá toàn bộ roadmap; cột Publish trong Excel được giữ nguyên (23 TRUE/337 FALSE). Không dùng nó để ẩn bài.
- Trạng thái khởi tạo dựa vào từng dòng bài học: 8 hoàn thành, 3 đang học, 1 tạm hoãn, 348 chưa học. Dashboard Excel có số tổng hợp Publish khác với các dòng chi tiết nên website giữ giá trị chi tiết.
- Cột ghi chú ngắn và tiến độ có trong snapshot nguồn. Kiểm tra/xóa thông tin cá nhân trong JSON trước khi đưa repo lên public theo ý muốn.
- Các URL sách và bài tập gốc có thể là trang chủ/placeholder. Website không tự tạo hoặc xác minh các URL bài tập cụ thể. Không bao gồm bản sao sách.
- Các thao tác tiến độ trên Website chỉ lưu trong localStorage, không cập nhật Excel hoặc GitHub. Xuất/nhập JSON để chuyển trình duyệt. GitHub Pages không có backend hoặc đăng nhập.
- Đã chạy kiểm tra dữ liệu và ba unit test logic lưu tiến độ ngoại tuyến. Môi trường lúc đóng gói không truy cập được npm registry: chưa cài dependency, chưa có package-lock, chưa build/render và chưa publish. Hãy thực hiện npm install và npm run build ở môi trường có mạng trước khi đưa lên GitHub.
- Phiên bản Astro/Starlight/Flexoki được ghi trong package.json. Nếu registry báo lỗi tương thích, đối chiếu tài liệu plugin và thay bộ phiên bản tương thích trước khi tạo lockfile.

## Tài liệu kỹ thuật

- Astro Starlight: https://starlight.astro.build/
- Starlight Flexoki: https://delucis.github.io/starlight-theme-flexoki/getting-started/
- Hướng dẫn triển khai GitHub Pages: https://docs.astro.build/en/guides/deploy/github/
