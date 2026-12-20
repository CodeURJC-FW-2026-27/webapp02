document.addEventListener('DOMContentLoaded', () => {
    initShoeForm();
});

const ALLOWED_SPORTS = ['Fútbol', 'Baloncesto', 'Running'];
const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
const DEBOUNCE_DELAY_MS = 300;

function initShoeForm() {
    const form = document.getElementById('shoe-form');
    if (!form) {
        return;
    }

    const isNew = form.dataset.isNew === 'true';
    const excludeId = form.dataset.excludeId || '';

    const shoeIdInput = document.getElementById('shoeId');
    const nameInput = document.getElementById('name');
    const brandInput = document.getElementById('brand');
    const priceInput = document.getElementById('price');
    const sizesInput = document.getElementById('selected-sizes');
    const sizeButtonsContainer = document.getElementById('size-buttons');
    const colourInput = document.getElementById('colour');
    const sportInput = document.getElementById('sport');
    const stockInput = document.getElementById('stock');
    const descriptionInput = document.getElementById('description');
    const imageInput = document.getElementById('image');

    const shoeIdError = document.getElementById('shoeId-error');
    const nameError = document.getElementById('name-error');
    const brandError = document.getElementById('brand-error');
    const priceError = document.getElementById('price-error');
    const sizesError = document.getElementById('sizes-error');
    const colourError = document.getElementById('colour-error');
    const sportError = document.getElementById('sport-error');
    const stockError = document.getElementById('stock-error');
    const descriptionError = document.getElementById('description-error');
    const imageError = document.getElementById('image-error');

    const saveButton = document.getElementById('save-shoe-btn');
    const saveSpinner = document.getElementById('save-shoe-spinner');
    const saveText = document.getElementById('save-shoe-text');

    let isSubmitting = false;

    // Apply Bootstrap validation classes and feedback message under a field
    function setFieldState(input, errorElement, message = '') {
        if (message) {
            input.classList.remove('is-valid');
            input.classList.add('is-invalid');
            errorElement.textContent = message;
            return false;
        }

        input.classList.remove('is-invalid');
        input.classList.add('is-valid');
        errorElement.textContent = '';
        return true;
    }

    // Remove validation classes while an asynchronous check is pending
    function clearFieldState(input, errorElement) {
        input.classList.remove('is-invalid', 'is-valid');
        errorElement.textContent = '';
    }

    // Toggle loading spinner and disabled state on the submit button
    function setSubmittingUI(submitting) {
        saveButton.disabled = submitting;
        saveSpinner.classList.toggle('d-none', !submitting);
        saveText.textContent = submitting ? 'Guardando...' : 'Guardar';
    }

    // Local synchronous validators matching server-side rules
    function validateShoeIdFormat() {
        if (shoeIdInput.validity.badInput) {
            return setFieldState(shoeIdInput, shoeIdError, 'El identificador debe ser un número entero mayor que 0.');
        }

        const rawId = shoeIdInput.value.trim();
        if (!rawId) {
            return setFieldState(shoeIdInput, shoeIdError, 'El identificador de la zapatilla es obligatorio.');
        }

        const shoeId = Number(rawId);
        if (!/^\d+$/.test(rawId) || !Number.isSafeInteger(shoeId) || shoeId < 1) {
            return setFieldState(shoeIdInput, shoeIdError, 'El identificador debe ser un número entero mayor que 0.');
        }

        clearFieldState(shoeIdInput, shoeIdError);
        return true;
    }

    function validateNameFormat() {
        const name = nameInput.value.trim();
        if (!name) {
            return setFieldState(nameInput, nameError, 'El nombre de la zapatilla es obligatorio.');
        }

        if (!/^[A-ZÁÉÍÓÚÜÑ]/.test(name)) {
            return setFieldState(nameInput, nameError, 'El nombre de la zapatilla debe comenzar por una letra mayúscula.');
        }

        clearFieldState(nameInput, nameError);
        return true;
    }

    function validateBrand() {
        const brand = brandInput.value.trim();
        return setFieldState(brandInput, brandError, brand ? '' : 'La marca es obligatoria.');
    }

    function validatePrice() {
        if (priceInput.validity.badInput) {
            return setFieldState(priceInput, priceError, 'Introduce un precio numérico válido.');
        }

        const rawPrice = priceInput.value.trim();
        if (!rawPrice) {
            return setFieldState(priceInput, priceError, 'El precio es obligatorio.');
        }

        const price = Number(rawPrice);
        if (!/^\d+(?:\.\d{1,2})?$/.test(rawPrice) || !Number.isFinite(price) || price < 1 || price > 5000) {
            return setFieldState(
                priceInput,
                priceError,
                'El precio debe estar entre 1 y 5000 € y tener como máximo dos decimales.'
            );
        }

        return setFieldState(priceInput, priceError);
    }

    function validateSizes() {
        const rawSizes = sizesInput.value.trim();
        let error = '';

        if (!rawSizes) {
            error = 'Debes seleccionar al menos una talla.';
        } else {
            const sizeValues = rawSizes.split(',').map((value) => value.trim());
            const validSizes = sizeValues.every((value) => {
                const size = Number(value);
                return /^\d+$/.test(value) && Number.isInteger(size) && size >= 38 && size <= 46;
            });
            if (!validSizes) {
                error = 'Las tallas deben ser números enteros entre 38 y 46.';
            }
        }

        if (sizeButtonsContainer) {
            const hasError = Boolean(error);
            sizeButtonsContainer.classList.toggle('border', hasError);
            sizeButtonsContainer.classList.toggle('border-danger', hasError);
            sizeButtonsContainer.classList.toggle('rounded', hasError);
            sizeButtonsContainer.classList.toggle('p-1', hasError);
        }

        return setFieldState(sizesInput, sizesError, error);
    }

    function validateColour() {
        const colour = colourInput.value.trim();
        return setFieldState(colourInput, colourError, colour ? '' : 'El color es obligatorio.');
    }

    function validateSport() {
        const sport = sportInput.value.trim();
        if (!sport) {
            return setFieldState(sportInput, sportError, 'Debes seleccionar un deporte.');
        }

        if (!ALLOWED_SPORTS.includes(sport)) {
            return setFieldState(sportInput, sportError, 'El deporte seleccionado no es válido.');
        }

        return setFieldState(sportInput, sportError);
    }

    function validateStock() {
        if (stockInput.validity.badInput) {
            return setFieldState(stockInput, stockError, 'El stock debe ser un número entero entre 0 y 10000.');
        }

        const rawStock = stockInput.value.trim();
        if (!rawStock) {
            return setFieldState(stockInput, stockError, 'El stock es obligatorio.');
        }

        const stock = Number(rawStock);
        if (!/^\d+$/.test(rawStock) || !Number.isSafeInteger(stock) || stock < 0 || stock > 10000) {
            return setFieldState(stockInput, stockError, 'El stock debe ser un número entero entre 0 y 10000.');
        }

        return setFieldState(stockInput, stockError);
    }

    function validateDescription() {
        const description = descriptionInput.value.trim();
        if (!description) {
            return setFieldState(descriptionInput, descriptionError, 'La descripción es obligatoria.');
        }

        if (description.length < 10 || description.length > 500) {
            return setFieldState(
                descriptionInput,
                descriptionError,
                'La descripción debe tener entre 10 y 500 caracteres.'
            );
        }

        return setFieldState(descriptionInput, descriptionError);
    }

    function validateImage() {
        const file = imageInput.files && imageInput.files[0];

        if (isNew && !file) {
            return setFieldState(imageInput, imageError, 'Debes seleccionar una imagen para la nueva zapatilla.');
        }

        if (file) {
            if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
                return setFieldState(imageInput, imageError, 'La imagen debe tener formato JPG, PNG, WEBP o GIF.');
            }

            if (file.size === 0) {
                return setFieldState(imageInput, imageError, 'El archivo de imagen está vacío.');
            }
        }

        return setFieldState(imageInput, imageError);
    }

    // Reusable helper for debounced AJAX uniqueness checks (name & shoeId)
    function createRemoteAvailabilityChecker(input, errorElement, endpoint, paramName, localValidator) {
        let debounceTimer = null;

        async function checkNow() {
            clearTimeout(debounceTimer);

            if (!localValidator()) {
                return false;
            }

            const valueToCheck = input.value.trim();
            const params = new URLSearchParams({ [paramName]: valueToCheck });
            if (excludeId) {
                params.set('excludeId', excludeId);
            }

            try {
                const response = await fetch(`${endpoint}?${params.toString()}`);
                const data = await response.json();

                // Ignore stale responses if the user kept typing
                if (input.value.trim() !== valueToCheck) {
                    return false;
                }

                if (!response.ok || !data.available) {
                    return setFieldState(
                        input,
                        errorElement,
                        data.message || 'No se pudo validar este campo en el servidor.'
                    );
                }

                return setFieldState(input, errorElement);
            } catch {
                if (input.value.trim() === valueToCheck) {
                    return setFieldState(input, errorElement, 'No se pudo comprobar la disponibilidad en el servidor.');
                }
                return false;
            }
        }

        function scheduleCheck() {
            clearTimeout(debounceTimer);

            if (!localValidator()) {
                return;
            }

            debounceTimer = setTimeout(() => {
                checkNow();
            }, DEBOUNCE_DELAY_MS);
        }

        return { checkNow, scheduleCheck };
    }

    const nameAvailability = createRemoteAvailabilityChecker(
        nameInput,
        nameError,
        '/shoes/check-name',
        'name',
        validateNameFormat
    );

    const shoeIdAvailability = createRemoteAvailabilityChecker(
        shoeIdInput,
        shoeIdError,
        '/shoes/check-id',
        'shoeId',
        validateShoeIdFormat
    );

    // Attach real-time validation listeners
    nameInput.addEventListener('input', nameAvailability.scheduleCheck);
    shoeIdInput.addEventListener('input', shoeIdAvailability.scheduleCheck);
    brandInput.addEventListener('input', validateBrand);
    priceInput.addEventListener('input', validatePrice);
    colourInput.addEventListener('input', validateColour);
    sportInput.addEventListener('change', validateSport);
    stockInput.addEventListener('input', validateStock);
    descriptionInput.addEventListener('input', validateDescription);
    
// Image preview and removal
const imagePreview = document.getElementById('image-preview');
const previewContainer = document.getElementById('image-preview-container');
const removeImageButton = document.getElementById('remove-image-btn');
const removeImageInput = document.getElementById('remove-image');
const dropZone = document.getElementById('image-drop-zone');

const originalImage = imagePreview.getAttribute('src');
let previewUrl = null;

function clearPreviewUrl() {
    if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
        previewUrl = null;
    }
}

function updateImagePreview() {
    clearPreviewUrl();

    const file = imageInput.files[0];
    const isValid = validateImage();

    if (file && isValid) {
        previewUrl = URL.createObjectURL(file);
        imagePreview.src = previewUrl;
        previewContainer.classList.remove('d-none');
        removeImageInput.value = 'false';

    } else if (originalImage && removeImageInput.value === 'false') {
        imagePreview.src = originalImage;
        previewContainer.classList.remove('d-none');

    } else {
        imagePreview.removeAttribute('src');
        previewContainer.classList.add('d-none');
    }
}

imageInput.addEventListener('change', updateImagePreview);

removeImageButton.addEventListener('click', () => {
    imageInput.value = '';
    removeImageInput.value = 'true';
    updateImagePreview();
});

// Drag and drop
dropZone.addEventListener('dragover', (event) => {
    event.preventDefault();
    dropZone.classList.add('drag-over');
});

dropZone.addEventListener('dragleave', () => {
    dropZone.classList.remove('drag-over');
});

dropZone.addEventListener('drop', (event) => {
    event.preventDefault();
    dropZone.classList.remove('drag-over');

    const file = event.dataTransfer.files[0];

    if (file) {
        const transfer = new DataTransfer();
        transfer.items.add(file);
        imageInput.files = transfer.files;

        updateImagePreview();
    }
});


    if (sizeButtonsContainer) {
        sizeButtonsContainer.addEventListener('click', (event) => {
            if (event.target.closest('.btn-size')) {
                validateSizes();
            }
        });
    }

    // Intercept form submission and send data + image via AJAX
    form.addEventListener('submit', async (event) => {
        event.preventDefault();

        if (isSubmitting) {
            return;
        }

        const localResults = [
            validateShoeIdFormat(),
            validateNameFormat(),
            validateBrand(),
            validatePrice(),
            validateSizes(),
            validateColour(),
            validateSport(),
            validateStock(),
            validateDescription(),
            validateImage()
        ];

        isSubmitting = true;
        setSubmittingUI(true);
        let shouldRedirect = false;

        try {
            // Confirm server-side uniqueness before submitting
            const [isIdUnique, isNameUnique] = await Promise.all([
                localResults[0] ? shoeIdAvailability.checkNow() : Promise.resolve(false),
                localResults[1] ? nameAvailability.checkNow() : Promise.resolve(false)
            ]);

            const isFormValid = localResults.every(Boolean) && isIdUnique && isNameUnique;
            if (!isFormValid) {
                const firstInvalid = form.querySelector('.is-invalid');
                if (firstInvalid) {
                    if (firstInvalid.type === 'hidden' && sizeButtonsContainer) {
                        sizeButtonsContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    } else {
                        firstInvalid.focus();
                    }
                }
                return;
            }

            const formData = new FormData(form);
            const response = await fetch(form.action, {
                method: 'POST',
                body: formData
            });

            let result = null;
            try {
                result = await response.json();
            } catch {
                result = null;
            }

            if (!response.ok || !result || !result.valid) {
                const message = (result && result.error) || 'No se pudo guardar la zapatilla en el servidor.';
                showErrorModal(message);
                return;
            }

            shouldRedirect = true;
            window.location.href = result.redirectUrl;
        } catch {
            showErrorModal('No se pudo conectar con el servidor. Inténtalo de nuevo.');
        } finally {
            if (!shouldRedirect) {
                isSubmitting = false;
                setSubmittingUI(false);
            }
        }
    });
}
