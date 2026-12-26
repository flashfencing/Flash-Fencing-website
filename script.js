const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menu.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', open);
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));
document.getElementById('year').textContent = new Date().getFullYear();
document.getElementById('quoteForm').addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.target);
  const subject = encodeURIComponent('Flash Fencing website enquiry - ' + data.get('service'));
  const body = encodeURIComponent(
    'Name: ' + data.get('name') + '\nContact: ' + data.get('contact') +
    '\nService: ' + data.get('service') + '\nProject details: ' + data.get('details')
  );
  window.location.href = 'mailto:info@flashfencing.pro?subject=' + subject + '&body=' + body;
});
