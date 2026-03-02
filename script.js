function generateQR() {
  const text = document.getElementById("qrText").value;
  const qrImage = document.getElementById("qrImage");

  if(text === ""){
    alert("Please enter some text");
    return;
  }

  qrImage.src = "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=" + encodeURIComponent(text);

  qrImage.style.display = "block";
}
