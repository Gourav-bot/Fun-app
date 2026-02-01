document.addEventListener("DOMContentLoaded", () => {
  const yesBtn = document.getElementById("yesBtn");
  const noBtn = document.getElementById("noBtn");
  const message = document.getElementById("message");
  const mainImg = document.getElementById("mainImg");

  let noClicks = 0;

  const images = [
    "images/cute1.png",
    "images/cute2.png",
    "images/cute3.png",
    "images/cute4.png",
    "images/cute5.png"
  ];

  const messages = [
    "真的吗？🥺",
    "再想一下嘛～",
    "婷婷，我有点紧张了 💗",
    "我会对你很好的 🌸",
    "已经没得选了 😈❤️"
  ];

  noBtn.addEventListener("click", () => {
    noClicks++;

    if (images[noClicks - 1]) {
      mainImg.src = images[noClicks - 1];
    }

    if (messages[noClicks - 1]) {
      message.textContent = messages[noClicks - 1];
    }

    // Grow YES button
    yesBtn.style.transform = `scale(${1 + noClicks * 0.4})`;

    // After 5 clicks, disable NO
    if (noClicks >= 5) {
      noBtn.style.display = "none";
      message.textContent = "只能点是的了 😏❤️";
    }
  });

  yesBtn.addEventListener("click", () => {
    mainImg.src = "images/celebrate.gif";
    message.textContent = "太好了！婷婷 💖💖💖";
    noBtn.style.display = "none";
    yesBtn.style.transform = "scale(1)";
  });
});
