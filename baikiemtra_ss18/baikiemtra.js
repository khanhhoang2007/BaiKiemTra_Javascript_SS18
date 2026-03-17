let inputContact = () => {
  let contactName = document.getElementById("contact-name");
  let valueName = contactName.value;
  let contactPhone = document.getElementById("contact-phone");
  let valuePhone = contactPhone.value;
  let contactEmail = document.getElementById("contact-email");
  let valueEmail = contactEmail.value;
  localStorage.setItem("name", valueName);
  localStorage.setItem("phone", valuePhone);
  localStorage.setItem("email", valueEmail);

  let displayName = localStorage.getItem("name");
  let displayPhone = localStorage.getItem("phone");
  let displayEmail = localStorage.getItem("email");

  // điều kiển của thêm tên

  //   if (valueName === "" || valuePhone === "" || valueEmail === "") {
  //     alert("Không được để trống");
  //   } else if (valueName.length >= 2) {
  //     alert("Tên dài tối thiêu 2 kí tự");
  //   } else if (valueName === valueName.trym()[0]) {
  //     alert("Tên không được để khoảng trống ở đầu");
  //   }

  //điều kiển của thêm số điện thoại
  if (valueName === "" || valuePhone === "" || valueEmail === "") {
    alert("Không được để trống");
  } else if (!valuePhone.startsWith("0")) {
    alert("Số điện thoại phải có số 0 ở đầu");
  } else if (valuePhone.length !== 10) {
    alert("Số điện thoại phải có đủ 10 số");
  } else {
    alert("Thêm liên hệ thành công");
  }
};
