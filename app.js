document.addEventListener('DOMContentLoaded', () => {
  const modalBackdrop = document.getElementById('empty-folder-modal');
  if (!modalBackdrop) return;

  const modalTitle = document.getElementById('modal-folder-title');
  const modalPath = document.getElementById('modal-folder-path');
  const closeBtn = document.getElementById('modal-close-btn');
  const spaceName = document.body.dataset.space || "therrs.'s space";

  const openModal = (folderName) => {
    modalTitle.textContent = folderName;
    modalPath.textContent = `therrs.'s space / ${spaceName} / ${folderName}`;
    modalBackdrop.classList.add('is-open');
    modalBackdrop.setAttribute('aria-hidden', 'false');
    closeBtn.focus();
  };

  const closeModal = () => {
    modalBackdrop.classList.remove('is-open');
    modalBackdrop.setAttribute('aria-hidden', 'true');
  };

  document.querySelectorAll('.empty-folder').forEach((btn) => {
    btn.addEventListener('click', () => {
      const folderName = btn.dataset.folderName || 'Empty Folder';
      openModal(folderName);
    });
  });

  closeBtn.addEventListener('click', closeModal);

  modalBackdrop.addEventListener('click', (event) => {
    if (event.target === modalBackdrop) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modalBackdrop.classList.contains('is-open')) {
      closeModal();
    }
  });
});
