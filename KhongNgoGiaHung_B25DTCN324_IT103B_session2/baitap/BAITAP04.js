let bookName = prompt("Nhập vào tên sách: ");
let borrowerName = prompt("Nhập tên người mượn: ");
let levelLiking = +prompt("Nhập vào mức độ yêu thích(1-5): ");

if(levelLiking === 5 || levelLiking === 4) {
    console.log("Đây là cuốn sách yêu thích của bạn, hãy đọc ngay!")
} else if (levelLiking === 3) {
    console.log("Sách này khá ổn, có thể mượn")
} else {
    console.log("Sách này bạn có thể cân nhắc mượn lại sau")
}