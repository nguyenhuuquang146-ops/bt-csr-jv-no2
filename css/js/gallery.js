/* Hàm chạy khi chuột di chuyển lên trên một ảnh xem trước */
function upDate(previewPic) {
  const imageDiv = document.getElementById("image");
  /* 1) Đổi ảnh nền của thẻ #image thành đường dẫn src của ảnh đang trỏ vào */
  imageDiv.style.backgroundImage = "url('" + previewPic.src + "')";
  /* 2) Đổi văn bản của thẻ #image thành nội dung alt của ảnh đang trỏ vào */
  imageDiv.innerHTML = previewPic.alt;
}

/* Hàm chạy khi chuột rời khỏi ảnh xem trước */
function unDo() {
  const imageDiv = document.getElementById("image");
  /* 1) Trả ảnh nền của thẻ #image về rỗng như ban đầu */
  imageDiv.style.backgroundImage = "url('')";
  /* 2) Trả văn bản của thẻ #image về dòng hướng dẫn mặc định */
  imageDiv.innerHTML = "Di chuột qua một hình ảnh bên dưới để hiển thị ở đây.";
}