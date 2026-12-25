// "Oyunu tanı" düğmeleri ilgili tanıtım penceresini açar
for (const button of document.querySelectorAll('[data-panel]')) {
  const panel = document.getElementById(button.dataset.panel);
  button.hidden = false;
  button.addEventListener('click', () => panel.showModal());
  panel.querySelector('.close').addEventListener('click', () => panel.close());
  // Pencerenin dışına basınca kapanır
  panel.addEventListener('click', (event) => {
    if (event.target === panel) panel.close();
  });
}

// Gizlilik menüsü dışarı basınca ya da Esc ile kapanır
const privacy = document.querySelector('footer details');
document.addEventListener('click', (event) => {
  if (!privacy.contains(event.target)) privacy.open = false;
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') privacy.open = false;
});

// İletişim: adresi panoya kopyalar; kopyalanamazsa adresi seçili bırakır
const contact = document.getElementById('iletisim');
const mail = contact.querySelector('.mail');
const copied = contact.querySelector('.copied');
contact.addEventListener('close', () => { copied.textContent = ''; });
contact.querySelector('.copy-mail').addEventListener('click', async () => {
  const english = document.documentElement.lang === 'en';
  try {
    await navigator.clipboard.writeText(mail.textContent);
    copied.textContent = english ? 'Address copied' : 'Adres kopyalandı';
  } catch {
    getSelection().selectAllChildren(mail);
    copied.textContent = english ? 'Address selected, you can copy it now' : 'Adres seçildi, kopyalayabilirsin';
  }
});
