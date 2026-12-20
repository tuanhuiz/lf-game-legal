# Hướng dẫn IT: đưa trang pháp lý và app-ads.txt lên domain LF

Ngày soạn: 2026-12-21 (Benk2, theo yêu cầu KD).
Người làm: IT của KD. Không đổi DNS trước khi đọc hết mục "Không được làm".

## Hiện trạng đã kiểm tra 2026-12-21 khoảng 00:59 ICT

- Domain `lfglobaltech.net` dùng nameserver Cloudflare: `nia.ns.cloudflare.com` và `kayden.ns.cloudflare.com`.
- Trang chủ `https://lfglobaltech.net/` là website WordPress của công ty, đang mở bình thường. Giữ nguyên trang này.
- `https://lfglobaltech.net/app-ads.txt` trả 404.
- `legal.lfglobaltech.net` chưa có bản ghi DNS.
- Trang pháp lý Skyport Idle đang chạy trên GitHub Pages:
  - https://tuanhuiz.github.io/lf-game-legal/skyport-idle/privacy/
  - https://tuanhuiz.github.io/lf-game-legal/skyport-idle/terms/
  - https://tuanhuiz.github.io/lf-game-legal/skyport-idle/support/
- Repo: `tuanhuiz/lf-game-legal`, nhánh `main`, thư mục gốc. GitHub Pages đã bật. Chưa gắn custom domain, để link github.io hiện tại không bị chuyển hướng.

## Không được làm

- Không đổi bản ghi A hoặc CNAME của `lfglobaltech.net` hay `www.lfglobaltech.net` sang GitHub. Làm vậy sẽ làm mất website WordPress của công ty.
- Không thêm file `CNAME` vào repo cho tới khi bản ghi DNS của `legal.lfglobaltech.net` đã tạo xong. Thêm sớm có thể làm link github.io đang dùng trên store bị chuyển sang tên miền chưa chạy.
- Không điền mã publisher giả vào `app-ads.txt`.

## Việc 1: trang pháp lý trên tên miền phụ

Mục tiêu: các trang pháp lý mở được tại `https://legal.lfglobaltech.net/` mà không đụng website công ty.

1. Trong Cloudflare, zone `lfglobaltech.net`, thêm bản ghi:
   - Type: `CNAME`
   - Name: `legal`
   - Target: `tuanhuiz.github.io`
   - Proxy status: **DNS only** (đám mây xám), không bật proxy màu cam lúc đầu, để GitHub cấp được chứng chỉ HTTPS.
2. Báo lại Benk2 hoặc KD khi bản ghi đã lưu. Sau đó mới thêm file `CNAME` với đúng một dòng `legal.lfglobaltech.net` vào repo `tuanhuiz/lf-game-legal`, rồi trong GitHub Pages của repo đó đặt custom domain `legal.lfglobaltech.net` và bật Enforce HTTPS khi GitHub cấp xong chứng chỉ.
3. Kiểm tra các URL sau trả 200:
   - https://legal.lfglobaltech.net/
   - https://legal.lfglobaltech.net/skyport-idle/privacy/
   - https://legal.lfglobaltech.net/skyport-idle/terms/
   - https://legal.lfglobaltech.net/skyport-idle/support/
4. Giữ link cũ `https://tuanhuiz.github.io/lf-game-legal/...` nếu GitHub vẫn phục vụ được, vì store có thể đang dùng link đó.

## Việc 2: app-ads.txt ở gốc domain

`app-ads.txt` phải nằm đúng tại `https://lfglobaltech.net/app-ads.txt`. Đặt nó trên `legal.lfglobaltech.net` hoặc trong đường dẫn `/lf-game-legal/` thì không đạt, vì trình thu thập tìm ở gốc domain nhà phát triển khai trên store.

Cách làm, chọn một cách:

1. Đưa file `app-ads.txt` vào thư mục gốc của WordPress trên hosting, cùng chỗ với trang chủ. Hoặc
2. Nếu hosting không cho ghi file ở gốc, dùng Cloudflare để phục vụ riêng đường dẫn `/app-ads.txt` từ nội dung đã chuẩn bị, không đổi trang chủ.

File mẫu đang nằm trong repo này: `app-ads.txt`. File đó **chưa có dòng seller**, vì LF chưa có mã publisher AdMob hoặc AppLovin. Chỉ upload file thật sau khi có mã publisher và đã thay dòng mẫu bằng dòng chính xác từ dashboard.

Sau khi upload, mở `https://lfglobaltech.net/app-ads.txt` và xác nhận trả 200, nội dung là text thuần, không phải trang HTML 404 của WordPress.

## Việc 3: trang pháp lý của game có quảng cáo

Trang Skyport Idle hiện ghi game không có quảng cáo trong game. Không sửa nội dung đó cho Skyport.

Khi một game bắt đầu hiện quảng cáo, cần trang privacy riêng cho game đó, ghi rõ SDK quảng cáo, Advertising ID và consent. Chưa viết đè lên trang Skyport.

## Xong thì báo lại

- `legal.lfglobaltech.net` đã trỏ chưa, và 4 URL ở việc 1 có trả 200 không.
- `https://lfglobaltech.net/app-ads.txt` đã trả 200 chưa. Nếu chưa có mã publisher thì báo là đang chờ file thật, đừng upload file mẫu như file chính thức.
