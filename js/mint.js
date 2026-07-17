document.addEventListener('DOMContentLoaded', () => {
  const notifyBtn = document.getElementById('notifyBtn');
  const notifyInput = document.getElementById('notifyInput');

  notifyBtn.addEventListener('click', () => {
    const email = notifyInput.value.trim();
    if (!email || !email.includes('@')) {
      alert('Please enter a valid email.');
      return;
    }
    notifyBtn.textContent = 'You\'re on the list!';
    notifyInput.value = '';
    setTimeout(() => { notifyBtn.textContent = 'Notify Me'; }, 2500);
  });
});