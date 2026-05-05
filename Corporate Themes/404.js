function goBack() {
  window.history.back();
}

window.addEventListener("load", () => {
  document.body.style.opacity = "0";
  document.body.style.transition = "opacity 1s ease";

  setTimeout(() => {
    document.body.style.opacity = "1";
  }, 100);
});

document.addEventListener("mousemove", (e) => {
  const errorCode = document.getElementById("errorCode");

  let x = (window.innerWidth / 2 - e.pageX) / 40;
  let y = (window.innerHeight / 2 - e.pageY) / 40;

  errorCode.style.transform = `translate(${x}px, ${y}px)`;
});