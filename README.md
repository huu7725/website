# PAPER SHOP – Nhóm 3

Website văn phòng phẩm, phụ kiện và quà tặng theo ảnh mẫu, tông hồng–trắng. Nội dung 15 sản phẩm và hình ảnh được lấy từ Baby_Cute_San_Pham.docx; thông tin nhóm lấy từ Tiên gửi Thuận nhé.docx.

## Mở website

Cách nhanh: mở `index.html` bằng Chrome hoặc Edge. Để dùng GPS và lưu dữ liệu ổn định, nên chạy trên localhost:

1. Cài Node.js nếu máy chưa có.
2. Mở terminal tại thư mục này, chạy `npm start` (không cần `npm install`).
3. Truy cập http://localhost:3000. Dừng máy chủ bằng Ctrl+C.

Trên Windows có thể nhấp đúp `MO_WEBSITE.bat` để khởi động, sau đó mở http://localhost:3000 trong trình duyệt.

## Chức năng

- 15 sản phẩm có ảnh, tên, mô tả, giá theo danh mục gốc; ba nhóm hàng, tìm kiếm không dấu, sắp xếp giá và tên.
- Chi tiết gồm ảnh đầy đủ theo tỷ lệ gốc, mô tả ngắn và đầy đủ, điểm nổi bật, chất liệu, quy cách, thiết kế, công dụng và đối tượng sử dụng theo catalogue tham khảo. Ảnh gốc Word nhỏ nên không phóng lớn vượt kích thước gốc. Các trường mô tả, điểm nổi bật và thông số có thể chỉnh trong trang quản lý. Danh mục cũ được bổ sung thông tin mới khi tải lại; giá, ảnh và mô tả tự sửa vẫn được giữ.
- Xem chi tiết, thêm giỏ, tăng/giảm số lượng, xóa sản phẩm; giỏ hàng giữ lại khi tải trang. Tối đa 99 đơn vị mỗi sản phẩm.
- Phí giao hàng minh họa 25.000đ; miễn phí từ 199.000đ.
- Nhập họ tên, số điện thoại, email tùy chọn, tỉnh/thành, phường/xã, địa chỉ, ghi chú. Lấy tọa độ GPS khi được cấp quyền; có liên kết mở vị trí trên bản đồ. GPS không tự điền địa chỉ, vẫn phải nhập địa chỉ đầy đủ.
- Chọn COD hoặc chuyển khoản ngân hàng. Đơn hàng, thanh toán và giao hàng đều là mô phỏng phục vụ học phần. Không kết nối ngân hàng, không thu tiền hoặc tạo vận đơn.
- Nhấn biểu tượng bút ở đầu trang hoặc liên kết quản lý cuối trang để thêm, sửa, xóa sản phẩm, tải ảnh, sửa thông tin nhóm và xem đơn mô phỏng.
- Ảnh JPG/PNG/WebP tối đa 8 MB được thu nhỏ đến 1.000 px và lưu vào IndexedDB cùng dữ liệu sản phẩm. Trường hợp IndexedDB không khả dụng sẽ thử localStorage; nếu không lưu được, trang báo lỗi thay vì xác nhận thành công.
- Chân trang có Nhóm 3, môn Thương Mại Điện Tử, TS. Vũ Thị Nữ, 11 thành viên, số điện thoại và email theo tài liệu.
- Giao diện thích ứng với điện thoại và máy tính; điều khiển bằng bàn phím và phím Esc để đóng hộp thoại.

## Phạm vi bản học phần

Đây là website tĩnh, không có tài khoản quản trị, cơ sở dữ liệu máy chủ hay cổng thanh toán thật. Sản phẩm chỉnh sửa, giỏ và đơn hàng chỉ có trên trình duyệt/thiết bị đang dùng. Mở bằng địa chỉ hoặc cổng khác sẽ có vùng dữ liệu riêng. Xóa dữ liệu trình duyệt sẽ xóa các chỉnh sửa và đơn đã lưu. Danh mục gốc 15 sản phẩm nằm trong `products.js` và thư mục `assets`.

Trước khi kinh doanh thực tế cần có máy chủ, phân quyền quản trị, lưu đơn tập trung, cấu hình giao hàng và tích hợp nhà cung cấp thanh toán. Ảnh trong tài liệu là ảnh minh họa; thông số cần đối chiếu mẫu thực tế.

## Cấu trúc

- `index.html`: giao diện và các hộp thoại.
- `styles.css`: giao diện hồng–trắng và responsive.
- `products.js`: dữ liệu gốc 15 sản phẩm.
- `app.js`: quản lý danh mục, IndexedDB, giỏ, đơn hàng, GPS.
- `assets/`: ảnh sản phẩm cục bộ và favicon, không phụ thuộc ảnh bên ngoài.
- `server.cjs`: máy chủ localhost, chỉ phục vụ các tệp website công khai; không công khai tài liệu Word nguồn.

Kiểm tra cú pháp: `npm run check`.
