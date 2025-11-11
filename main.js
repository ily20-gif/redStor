// Menu toggle
let MenuItems = document.getElementById("MenuItems");
if (MenuItems) {
  MenuItems.style.maxHeight = "0px";
  function menutoggle() {
    if (MenuItems.style.maxHeight == "0px") {
      MenuItems.style.maxHeight = "200px";
    } else {
      MenuItems.style.maxHeight = "0px";
    }
  }
  window.menutoggle = menutoggle;
}

// Product gallery
let ProductImg = document.getElementById("ProductImg");
let SmallImg = document.getElementsByClassName("small-img");
if (ProductImg && SmallImg.length > 0) {
  for (let i = 0; i < SmallImg.length; i++) {
    SmallImg[i].onclick = function () {
      ProductImg.src = SmallImg[i].src;
    };
  }
}

// Account page login/register
window.onload = function () {
  const loginForm = document.getElementById("Login");
  const regForm = document.getElementById("Register");
  const indicator = document.getElementById("indicator");

  if (loginForm && regForm && indicator) {
    window.Login = function () {
      regForm.style.transform = "translateX(300px)";
      loginForm.style.transform = "translateX(300px)";
      indicator.style.transform = "translateX(0px)";
    };

    window.Register = function () {
      regForm.style.transform = "translateX(0px)";
      loginForm.style.transform = "translateX(0px)";
      indicator.style.transform = "translateX(100px)";
    };
  }
};
