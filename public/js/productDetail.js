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

   
    

    // Auxiliary functions
 

 
    
    const reviewsList = document.getElementById('reviewsList');

    // Escapa caracteres especiales HTML para evitar inyección de código y romper data-*
    function escapeHTML(value) {
        return String(value ?? '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    // Genera el HTML de una tarjeta de reseña idéntico al de views/producto.html
    function buildReviewCardHTML(review) {
        const id = escapeHTML(review._id);
        const user = escapeHTML(review.user);
        const date = escapeHTML(review.date);
        const rating = escapeHTML(review.rating);
        const text = escapeHTML(review.text);

        return `
            <div class="card mb-3 p-3 review-card"
                 data-review-id="${id}"
                 data-user="${user}"
                 data-date="${date}"
                 data-rating="${rating}"
                 data-text="${text}">
                <div class="d-flex justify-content-between align-items-center mb-2">
                    <div>
                        <strong>${user}</strong>
                        <span class="text-muted ms-2">(${date})</span>
                    </div>
                    <span class="badge bg-dark">Puntuación: ${rating} / 5</span>
                </div>

                <p class="mb-3">${text}</p>

                <div class="d-flex gap-2">
                    <button type="button" class="btn btn-sm btn-outline-dark edit-review-btn">Editar</button>

                    <button type="button" class="btn btn-sm btn-danger delete-review-btn">
                        <span class="spinner-border spinner-border-sm d-none me-1" role="status" aria-hidden="true"></span>
                        Borrar
                    </button>
                </div>
            </div>
        `;
    }

    // Valida un campo individual y aplica las clases .is-valid / .is-invalid de Bootstrap
    function validateReviewField(field) {
        const name = field.name;
        const value = field.value.trim();
        let errorMessage = '';

        if (name === 'user') {
            if (!value) {
                errorMessage = 'El nombre de usuario es obligatorio.';
            } else if (value.length < 2 || value.length > 50) {
                errorMessage = 'El nombre de usuario debe tener entre 2 y 50 caracteres.';
            }
        } else if (name === 'date') {
            if (!value) {
                errorMessage = 'La fecha es obligatoria.';
            } else if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
                errorMessage = 'La fecha debe tener el formato año-mes-día.';
            } else {
                const parsedDate = new Date(`${value}T00:00:00.000Z`);
                if (
                    value.startsWith('0000-') ||
                    Number.isNaN(parsedDate.getTime()) ||
                    parsedDate.toISOString().slice(0, 10) !== value
                ) {
                    errorMessage = 'La fecha introducida no existe.';
                }
            }
        } else if (name === 'rating') {
            const rating = Number(value);
            if (!value) {
                errorMessage = 'La valoración es obligatoria.';
            } else if (!/^\d+$/.test(value) || !Number.isInteger(rating) || rating < 1 || rating > 5) {
                errorMessage = 'La puntuación debe ser un número entero entre 1 y 5.';
            }
        } else if (name === 'text') {
            if (!value) {
                errorMessage = 'El comentario de la reseña es obligatorio.';
            } else if (value.length < 5 || value.length > 300) {
                errorMessage = 'El comentario debe tener entre 5 y 300 caracteres.';
            }
        }

        const feedbackEl = field.parentElement.querySelector('.invalid-feedback');

        if (errorMessage) {
            field.classList.remove('is-valid');
            field.classList.add('is-invalid');
            if (feedbackEl) {
                feedbackEl.textContent = errorMessage;
            }
            return false;
        }

        field.classList.remove('is-invalid');
        field.classList.add('is-valid');
        if (feedbackEl) {
            feedbackEl.textContent = '';
        }
        return true;
    }

    // Valida todos los campos de un formulario de reseña
    function validateReviewForm(form) {
        const fields = form.querySelectorAll('input[name], textarea[name]');
        let isFormValid = true;

        fields.forEach((field) => {
            if (!validateReviewField(field)) {
                isFormValid = false;
            }
        });

        return isFormValid;
    }

    // Limpia los estados visuales de Bootstrap tras resetear el formulario
    function resetFormValidation(form) {
        const fields = form.querySelectorAll('input[name], textarea[name]');
        fields.forEach((field) => {
            field.classList.remove('is-valid', 'is-invalid');
            const feedbackEl = field.parentElement.querySelector('.invalid-feedback');
            if (feedbackEl) {
                feedbackEl.textContent = '';
            }
        });
    }



    
    // Create review with Bootstrap validation and AJAX 
   


    
    const newReviewForm = document.getElementById('newReviewForm');
    const addReviewBtn = document.getElementById('addReviewBtn');

    if (newReviewForm) {
        // Validación en tiempo real al escribir o cambiar cada campo
        newReviewForm.querySelectorAll('input[name], textarea[name]').forEach((field) => {
            field.addEventListener('input', () => validateReviewField(field));
            field.addEventListener('change', () => validateReviewField(field));
        });

        newReviewForm.addEventListener('submit', async (event) => {
            event.preventDefault();

            if (!validateReviewForm(newReviewForm)) {
                return;
            }

            const payload = {
                user: newReviewForm.elements.user.value.trim(),
                date: newReviewForm.elements.date.value.trim(),
                rating:newReviewForm.elements.rating.value.trim(),
                text: newReviewForm.elements.text.value.trim()
            };

            toggleButtonLoading(addReviewBtn, true);

            try {
                const response = await fetch(`/shoe/${shoeId}/review/new`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify(payload)
                });

                const data = await response.json();

                if (!response.ok || !data.valid) {
                    // Mantiene los datos escritos para que el usuario pueda corregirlos
                    showErrorModal(data.error || 'No se pudo guardar la reseña.');
                    return;
                }

                // Elimina el texto de "Todavía no hay reseñas..." si existía
                const noReviewsMsg = document.getElementById('noReviewsMessage');
                if (noReviewsMsg) {
                    noReviewsMsg.remove();
                }

                // Inserta la nueva reseña al final de la lista sin recargar la página
                if (reviewsList && data.review) {
                    reviewsList.insertAdjacentHTML('beforeend', buildReviewCardHTML(data.review));
                }

                newReviewForm.reset();
                resetFormValidation(newReviewForm);
            } catch {
                showErrorModal('Error de conexión con el servidor al publicar la reseña.');
            } finally {
                toggleButtonLoading(addReviewBtn, false);
            }
        });
    }



    
    // Inline review editing and deletion via AJAX (final step)
   



    // Genera el formulario inline pre-rellenado dentro de la tarjeta de reseña
    function buildInlineEditFormHTML(review) {
        const user = escapeHTML(review.user);
        const date = escapeHTML(review.date);
        const rating = escapeHTML(review.rating);
        const text = escapeHTML(review.text);

        return `
            <form class="edit-review-form" novalidate>
                <div class="row g-2 mb-2">
                    <div class="col-12 col-md-5">
                        <label class="form-label form-label-sm mb-1">Nombre de usuario</label>
                        <input type="text" class="form-control form-control-sm" name="user"
                               value="${user}" required minlength="2" maxlength="50">
                        <div class="invalid-feedback"></div>
                    </div>

                    <div class="col-6 col-md-4">
                        <label class="form-label form-label-sm mb-1">Fecha</label>
                        <input type="date" class="form-control form-control-sm" name="date"
                               value="${date}" required>
                        <div class="invalid-feedback"></div>
                    </div>

                    <div class="col-6 col-md-3">
                        <label class="form-label form-label-sm mb-1">Valoración (1-5)</label>
                        <input type="number" class="form-control form-control-sm" name="rating"
                               value="${rating}" min="1" max="5" required>
                        <div class="invalid-feedback"></div>
                    </div>
                </div>

                <div class="mb-3">
                    <label class="form-label form-label-sm mb-1">Comentario</label>
                    <textarea class="form-control form-control-sm" name="text" rows="3"
                              required minlength="5" maxlength="300">${text}</textarea>
                    <div class="invalid-feedback"></div>
                </div>

                <div class="d-flex gap-2">
                    <button type="submit" class="btn btn-sm btn-success save-review-btn">
                        <span class="spinner-border spinner-border-sm d-none me-1" role="status" aria-hidden="true"></span>
                        Guardar
                    </button>
                    <button type="button" class="btn btn-sm btn-outline-secondary cancel-edit-btn">
                        Cancelar
                    </button>
                </div>
            </form>
        `;
    }

    if (reviewsList) {
        // Delegación de clics para Editar, Cancelar y Borrar reseñas
        reviewsList.addEventListener('click', async (event) => {
            const editBtn = event.target.closest('.edit-review-btn');
            const cancelBtn = event.target.closest('.cancel-edit-btn');
            const deleteBtn = event.target.closest('.delete-review-btn');

            // 1. Activar modo edición inline
            if (editBtn) {
                const card = editBtn.closest('.review-card');
                if (!card) return;

                card.innerHTML = buildInlineEditFormHTML({
                    user: card.dataset.user,
                    date: card.dataset.date,
                    rating: card.dataset.rating,
                    text: card.dataset.text
                });

                // Validación en tiempo real en los campos del formulario inline
                card.querySelectorAll('input[name], textarea[name]').forEach((field) => {
                    field.addEventListener('input', () => validateReviewField(field));
                    field.addEventListener('change', () => validateReviewField(field));
                });
                return;
            }

            // 2. Cancelar edición inline y restaurar la tarjeta original
            if (cancelBtn) {
                const card = cancelBtn.closest('.review-card');
                if (!card) return;

                card.outerHTML = buildReviewCardHTML({
                    _id: card.dataset.reviewId,
                    user: card.dataset.user,
                    date: card.dataset.date,
                    rating: card.dataset.rating,
                    text: card.dataset.text
                });
                return;
            }

            // 3. Borrar reseña por AJAX
            if (deleteBtn) {
                const card = deleteBtn.closest('.review-card');
                if (!card) return;

                const reviewId = card.dataset.reviewId;
                toggleButtonLoading(deleteBtn, true);

                try {
                    const response = await fetch(`/shoe/${shoeId}/review/${reviewId}/delete`, {
                        method: 'POST',
                        headers: {
                            'Accept': 'application/json'
                        }
                    });

                    const data = await response.json();

                    if (!response.ok || !data.valid) {
                        showErrorModal(data.error || 'No se pudo eliminar la reseña.');
                        toggleButtonLoading(deleteBtn, false);
                        return;
                    }

                    card.remove();

                    // Si no quedan reseñas, volver a mostrar el mensaje vacío
                    if (reviewsList.querySelectorAll('.review-card').length === 0) {
                        reviewsList.innerHTML = '<p id="noReviewsMessage" class="text-muted">Todavía no hay reseñas para esta zapatilla. ¡Sé el primero en opinar!</p>';
                    }
                } catch {
                    showErrorModal('Error de conexión con el servidor al eliminar la reseña.');
                    toggleButtonLoading(deleteBtn, false);
                }
            }
        });

        // Delegación de envío (submit) para guardar la edición inline
        reviewsList.addEventListener('submit', async (event) => {
            if (!event.target.matches('.edit-review-form')) {
                return;
            }

            event.preventDefault();

            const editForm = event.target;
            const card = editForm.closest('.review-card');
            if (!card) return;

            if (!validateReviewForm(editForm)) {
                return;
            }

            const reviewId = card.dataset.reviewId;
            const saveBtn = editForm.querySelector('.save-review-btn');

            const payload = {
                user: editForm.elements.user.value.trim(),
                date: editForm.elements.date.value.trim(),
                rating: editForm.elements.rating.value.trim(),
                text: editForm.elements.text.value.trim()
            };

            toggleButtonLoading(saveBtn, true);

            try {
                const response = await fetch(`/shoe/${shoeId}/review/${reviewId}/edit`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify(payload)
                });

                const data = await response.json();

                if (!response.ok || !data.valid) {
                    // Mantiene abierto el formulario inline para no perder los cambios
                    showErrorModal(data.error || 'No se pudo actualizar la reseña.');
                    toggleButtonLoading(saveBtn, false);
                    return;
                }

                // Sustituye el formulario por la tarjeta actualizada y refresca los data-*
                card.outerHTML = buildReviewCardHTML(data.review);
            } catch {
                showErrorModal('Error de conexión con el servidor al actualizar la reseña.');
                toggleButtonLoading(saveBtn, false);
            }
        });
    }

});