(() => {
  const searchInput = document.querySelector('#question-search');
  const cards = Array.from(document.querySelectorAll('.question-card[data-status]'));
  const filterButtons = Array.from(document.querySelectorAll('[data-status-filter]'));
  const noResults = document.querySelector('#no-results');

  if (!searchInput || cards.length === 0) return;

  let activeStatus = 'all';

  function updateCards() {
    const query = searchInput.value.trim().toLowerCase();
    let visibleCount = 0;

    cards.forEach((card) => {
      const matchesText = (card.dataset.search || '').toLowerCase().includes(query);
      const matchesStatus = activeStatus === 'all' || card.dataset.status === activeStatus;
      const visible = matchesText && matchesStatus;
      card.hidden = !visible;
      if (visible) visibleCount += 1;
    });

    if (noResults) noResults.hidden = visibleCount !== 0;
  }

  searchInput.addEventListener('input', updateCards);

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      activeStatus = button.dataset.statusFilter;
      filterButtons.forEach((item) => {
        const selected = item === button;
        item.classList.toggle('is-active', selected);
        item.setAttribute('aria-pressed', String(selected));
      });
      updateCards();
    });
  });

  const params = new URLSearchParams(window.location.search);
  const initialQuery = params.get('q');
  const initialStatus = params.get('status');
  if (initialQuery) searchInput.value = initialQuery;
  if (initialStatus) {
    const match = filterButtons.find((button) => button.dataset.statusFilter === initialStatus);
    if (match) {
      activeStatus = initialStatus;
      filterButtons.forEach((item) => {
        const selected = item === match;
        item.classList.toggle('is-active', selected);
        item.setAttribute('aria-pressed', String(selected));
      });
    }
  }
  if (initialQuery || initialStatus) updateCards();
})();
