const actionButton = document.querySelector('#action-button');
const status = document.querySelector('#status');

actionButton.addEventListener('click', () => {
  status.textContent = 'Versa is ready to take shape.';
});
