(() => {
  // Add a "#" link to each section heading in an entry, so a specific
  // section can be linked to directly (e.g. .../questions/x/#derivation).
  // Kramdown already gives headings ids (auto_ids in _config.yml).
  const headings = document.querySelectorAll('.prose h2[id], .prose h3[id]');

  headings.forEach((heading) => {
    const link = document.createElement('a');
    link.className = 'heading-anchor';
    link.href = '#' + heading.id;
    link.textContent = '#';
    link.setAttribute('aria-label', 'Link to this section: ' + heading.textContent.trim());
    heading.appendChild(link);
  });
})();
