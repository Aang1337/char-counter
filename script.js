let text = document.getElementById('text');
let count = document.getElementById('count');

text.addEventListener('keyup', function () {
  count.innerHTML = text.value.length;
});
