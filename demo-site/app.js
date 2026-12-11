function showMessage(msg) {
  const out = document.getElementById('out');
  out.textContent = msg;
}
document.getElementById('greetBtn').addEventListener('click', function () {
  showMessage('Hello, client!');
});
