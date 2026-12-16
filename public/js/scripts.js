document.addEventListener('DOMContentLoaded', () => {
    initSizeSelector();
    initInfiniteScroll();
});

// Initialize interactive size selection buttons on the shoe form
function initSizeSelector() {
    const selectedSizesInput = document.getElementById('selected-sizes');
    const selectedSizesDisplay = document.getElementById('show-size');
    const sizeButtons = document.querySelectorAll('.btn-size');

    if (!selectedSizesInput || sizeButtons.length === 0) {
        return;
    }

    const selectedSizes = new Set(
        selectedSizesInput.value
            .split(',')
            .map((s) => s.trim())
            .filter((s) => s !== '')
    );

    function syncSizesUI() {
        const sorted = Array.from(selectedSizes).sort((a, b) => Number(a) - Number(b));
        const textValue = sorted.join(',');
        selectedSizesInput.value = textValue;
        if (selectedSizesDisplay) {
            selectedSizesDisplay.textContent = textValue;
        }
    }

    // Highlight pre-selected buttons on load and attach click listeners
    sizeButtons.forEach((button) => {
        const size = button.getAttribute('data-size');
        if (selectedSizes.has(size)) {
            button.classList.add('active', 'selected');
        }

        button.addEventListener('click', () => {
            if (selectedSizes.has(size)) {
                selectedSizes.delete(size);
                button.classList.remove('active', 'selected');
            } else {
                selectedSizes.add(size);
                button.classList.add('active', 'selected');
            }
            syncSizesUI();
        });
    });

    syncSizesUI();
}

// Initialize AJAX infinite scroll on the main catalog page
function initInfiniteScroll() {
    const shoesGrid = document.getElementById('shoes-grid');
    const loadingSpinner = document.getElementById('loading-spinner');
    const endMessage = document.getElementById('end-of-catalog');

    if (!shoesGrid || !loadingSpinner) {
        return;
    }

    let currentPage = Number(shoesGrid.dataset.currentPage) || 1;
    const totalPages = Number(shoesGrid.dataset.totalPages) || 1;
    const query = shoesGrid.dataset.query || '';
    const sport = shoesGrid.dataset.sport || '';
    let isLoading = false;

    if (currentPage >= totalPages) {
        return;
    }

    async function loadNextPage() {
        if (isLoading || currentPage >= totalPages) {
            return;
        }

        isLoading = true;
        loadingSpinner.classList.remove('d-none');

        try {
            const nextPage = currentPage + 1;
            const params = new URLSearchParams({
                page: nextPage,
                query,
                sport
            });

            const response = await fetch(`/shoes?${params.toString()}`);
            if (!response.ok) {
                throw new Error(`HTTP error ${response.status}`);
            }

            const cardsHtml = await response.text();

            if (cardsHtml.trim() === '') {
                currentPage = totalPages;
            } else {
                shoesGrid.insertAdjacentHTML('beforeend', cardsHtml);
                currentPage = nextPage;
            }

            if (currentPage >= totalPages && endMessage) {
                endMessage.classList.remove('d-none');
            }
        } catch (error) {
            console.error('Error loading more shoes:', error);
        } finally {
            isLoading = false;
            loadingSpinner.classList.add('d-none');
        }
    }

    function handleScroll() {
        const scrollBottom = window.innerHeight + window.scrollY;
        const triggerPoint = document.documentElement.scrollHeight - 200;

        if (scrollBottom >= triggerPoint) {
            loadNextPage();
        }
    }

    window.addEventListener('scroll', handleScroll);

    // Load next page automatically if viewport is tall enough that no scrollbar appears initially
    if (document.documentElement.scrollHeight <= window.innerHeight) {
        loadNextPage();
    }
}