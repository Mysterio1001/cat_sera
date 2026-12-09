const viewer = document.querySelector('dialog');
const detail = document.querySelector('#detail');
const detailTitle = document.querySelector('#detail-title');

// 用卡片上的同一張照片顯示大圖，離線也能核對照片中的物品。
function openPhoto(event) {
  const button = event.currentTarget;
  const photo = button.querySelector('img');

  detailTitle.textContent = button.dataset.title;
  detail.alt = photo.alt;
  detail.src = photo.src;
  viewer.showModal();
}

if (typeof viewer.showModal === 'function') {
  document.querySelectorAll('.photo-button').forEach(button => {
    button.disabled = false;
    button.addEventListener('click', openPhoto);
  });
  document.querySelector('.hint').hidden = false;
  document.querySelector('.close').addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', event => {
    if (event.target !== viewer) return;
    const rect = viewer.getBoundingClientRect();

    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) {
      viewer.close();
    }
  });
}
