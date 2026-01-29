let bookName = prompt("Nhập tên sách");
let bookAuthor = prompt("Nhập tên tác giả");
let publishYear = Number(prompt("Nhập năm xuất bản"));

if (publishYear==2026) {
    console.log("Đây là sách mới");
}
else if (2026 - publishYear <= 5) {
    console.log("Đây là sách khá mới");
}
else {
    console.log("Đây là sách cũ");
}
