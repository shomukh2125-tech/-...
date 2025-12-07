const noButtons = [
  document.getElementById('noBtn1'),
  document.getElementById('noBtn2'),
  document.getElementById('noBtn3')
];

noButtons.forEach(btn => {
  // على الماوس
  btn.addEventListener('mouseover', () => {
    let x = Math.random() * (window.innerWidth - 100);
    let y = Math.random() * (window.innerHeight - 50);
    btn.style.left = x + 'px';
    btn.style.top = y + 'px';
  });

  // على الجوال / اللمس
  btn.addEventListener('touchstart', () => {
    let x = Math.random() * (window.innerWidth - 100);
    let y = Math.random() * (window.innerHeight - 50);
    btn.style.left = x + 'px';
    btn.style.top = y + 'px';
  });
});