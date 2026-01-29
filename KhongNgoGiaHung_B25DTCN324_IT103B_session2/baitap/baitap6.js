let bookName = prompt("Nhập vào tên sách");
let borrowerName = prompt("Nhập tên người mượn");
let bookStatus = prompt("Nhập tình trạng sách (Có sẵn/Đã mượn/Không có sẵn)")
let borrowDay = +prompt("Nhập số ngày mượn");
let libraryCard = prompt("Bạn có thẻ thư viện không (Có/Không)")

if (bookStatus === "có sẵn" && libraryCard === "có") {
    console.log("Chúc mừng, bạn có thể mượn sách này");
} 
else if (bookStatus === "đã mượn" && borrowDay < 30) {
    if (libraryCard === "có") {
        console.log("Sách đang được mượn, vui lòng đợi đến khi trả lại");
    } else if (libraryCard === "không") {
        console.log("Bạn không thể mượn sách nếu không có thẻ thư viện");
    } else {
        console.log("Thông tin không hợp lệ, vui lòng nhập lại");
    }
} 
else if (bookStatus === "không có sẵn") {
    console.log("Sách này hiện tại không có sẵn trong thư viện, bạn có thể đăng ký mượn sau");
} 
else {
    console.log("Thông tin không hợp lệ, vui lòng nhập lại");
}