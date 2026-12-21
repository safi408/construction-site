document.addEventListener('DOMContentLoaded', () => {
    const filterButtons = document.querySelectorAll('[data-project-filter]');
    const projectCards = document.querySelectorAll('[data-project-category]');
    const visibleCount = document.getElementById('projects-visible-count');
    const visibleSummary = document.getElementById('projects-visible-summary');

    if (!filterButtons.length || !projectCards.length) return;

    const projectGrids = new Set(
        Array.from(projectCards, (card) => card.closest('.projects-grid')).filter(Boolean)
    );

    filterButtons.forEach((button) => {
        button.addEventListener('click', () => {
            const selectedCategory = button.dataset.projectFilter;
            let visibleProjects = 0;

            filterButtons.forEach((filterButton) => {
                const isActive = filterButton === button;
                filterButton.classList.toggle('active', isActive);
                filterButton.setAttribute('aria-pressed', String(isActive));
            });

            projectCards.forEach((card) => {
                const shouldShow = selectedCategory === 'all' || card.dataset.projectCategory === selectedCategory;
                card.hidden = !shouldShow;
                if (shouldShow) visibleProjects += 1;
            });

            projectGrids.forEach((grid) => {
                const isFiltered = selectedCategory !== 'all';
                grid.classList.toggle('is-filtered', isFiltered);
                const rightColumn = grid.querySelector('.project-right-column');
                if (rightColumn) {
                    rightColumn.hidden = !Array.from(rightColumn.querySelectorAll('[data-project-category]'))
                        .some((card) => !card.hidden);
                }
            });

            if (visibleCount) visibleCount.textContent = String(visibleProjects);
            if (visibleSummary) visibleSummary.textContent = String(visibleProjects);
            if (window.AOS) AOS.refresh();
        });
    });
});
