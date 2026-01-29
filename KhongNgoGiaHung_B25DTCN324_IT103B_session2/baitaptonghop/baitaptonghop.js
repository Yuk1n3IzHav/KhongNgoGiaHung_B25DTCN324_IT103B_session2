let userName = prompt("Nhập tên người dùng:");
let role = prompt("Nhập vai trò (admin / student / guest):");
let balance = prompt("Nhập số dư tài khoản:");
let cardStatus = prompt("Trạng thái thẻ (true nếu hoạt động):");
let lateDays = prompt("Số ngày quá hạn trả sách:");

role = role ? role.toLowerCase() : "";
balance = Number(balance);
lateDays = Number(lateDays);
cardStatus = cardStatus === "true";

let roleMessage = "";

switch (role) {
  case "admin":
    roleMessage = "Chào Admin, bạn có toàn quyền hệ thống";
    break;
  case "student":
    roleMessage = "Chào sinh viên, bạn có thể mượn sách";
    break;
  case "guest":
    roleMessage = "Chào khách, bạn chỉ có thể đọc tại chỗ";
    break;
  default:
    roleMessage = "Lỗi: Vai trò không hợp lệ!";
}

let borrowResult = "";
let reason = "";

if (!userName) {
  borrowResult = "YÊU CẦU BỊ TỪ CHỐI";
  reason = "Tên người dùng không được để trống";
} else if (!(role === "student" || role === "admin")) {
  borrowResult = "YÊU CẦU BỊ TỪ CHỐI";
  reason = "Không có quyền mượn sách";
} else if (balance <= 0) {
  borrowResult = "YÊU CẦU BỊ TỪ CHỐI";
  reason = "Tài khoản không đủ số dư";
} else if (!cardStatus) {
  borrowResult = "YÊU CẦU BỊ TỪ CHỐI";
  reason = "Thẻ thư viện đang bị khóa";
} else {
  borrowResult = "ĐƯỢC PHÉP MƯỢN SÁCH";
}

let fine = 0;
let returnStatus = "";

if (lateDays <= 0) {
  returnStatus = "Cảm ơn bạn đã trả đúng hạn";
} else if (lateDays >= 1 && lateDays <= 5) {
  fine = lateDays * 5000;
  returnStatus = `Quá hạn ${lateDays} ngày`;
} else if (lateDays >= 6 && lateDays <= 10) {
  fine = 25000 + (lateDays - 5) * 10000;
  returnStatus = `Quá hạn ${lateDays} ngày`;
} else {
  fine = 200000;
  returnStatus = `Quá hạn ${lateDays} ngày - TÀI KHOẢN BỊ KHÓA`;
}

console.log(`
--- HỆ THỐNG MƯỢN TRẢ ---

Người dùng: ${userName ? userName.toUpperCase() : "KHÔNG XÁC ĐỊNH"}

Quyền hạn: ${roleMessage}

Kết quả mượn: ${borrowResult}
${reason ? "Lý do: " + reason : ""}

Tình trạng trả sách: ${returnStatus}

Tiền phạt: ${fine} VNĐ
`);
