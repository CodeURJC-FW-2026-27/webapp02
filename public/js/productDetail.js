document.addEventListener('DOMContentLoaded', () => {
    const pageContainer = document.getElementById('productDetailPage');
    if (!pageContainer) {
        return;
    }

    const shoeId = pageContainer.dataset.shoeId;

    // Helper to toggle the Bootstrap spinner and disabled state on any button
    function toggleButtonLoading(button, isLoading) {
        if (!button) {
            return;
        }
        const spinner = button.querySelector('.spinner-border');
        button.disabled = isLoading;
        if (spinner) {
            spinner.classList.toggle('d-none', !isLoading);
        }
    }

    
    //Delete main entity (shoe) via AJAX with confirmation modal
    
    const deleteShoeModalEl = document.getElementById('deleteShoeModal');
    const confirmDeleteShoeBtn = document.getElementById('confirmDeleteShoeBtn');

    if (confirmDeleteShoeBtn) {
        confirmDeleteShoeBtn.addEventListener('click', async () => {
            toggleButtonLoading(confirmDeleteShoeBtn, true);

            try {
                const response = await fetch(`/shoe/${shoeId}/delete`, {
                    method: 'POST',
                    headers: {
                        'Accept': 'application/json'
                    }
                });

                const data = await response.json();

                if (!response.ok || !data.valid) {
                    if (deleteShoeModalEl) {
                        bootstrap.Modal.getOrCreateInstance(deleteShoeModalEl).hide();
                    }
                    showErrorModal(data.error || 'No se pudo eliminar la zapatilla.');
                    toggleButtonLoading(confirmDeleteShoeBtn, false);
                    return;
                }

                // Redirect to main page after successful deletion
                window.location.href = data.redirectUrl || '/';
            } catch {
                if (deleteShoeModalEl) {
                    bootstrap.Modal.getOrCreateInstance(deleteShoeModalEl).hide();
                }
                showErrorModal('Error de conexión con el servidor al intentar borrar la zapatilla.');
                toggleButtonLoading(confirmDeleteShoeBtn, false);
            }
        });
    }

    // =========================================================================
    // BLOCK B: Create review with Bootstrap validation and AJAX (next step)
    // =========================================================================


    // =========================================================================
    // BLOCK C: Inline review editing and deletion via AJAX (final step)
    // =========================================================================

});