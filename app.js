function changecolor(color) {
  document.body.style.backgroundColor = color;
  document.body.style.transition = "background-color 0.3s ease";
}
function resetcolor() {
  document.body.style.backgroundColor = "white";
  document.body.style.transition = "none";
}
