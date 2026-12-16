// Display the reusable Bootstrap error modal with a custom message
function showErrorModal(message) {
    const modalElement = document.getElementById('errorModal');
    const messageElement = document.getElementById('errorModalMessage');

    if (!modalElement || !messageElement) {
        return;
    }

    messageElement.textContent = message;
    const errorModal = bootstrap.Modal.getOrCreateInstance(modalElement);
    errorModal.show();
}