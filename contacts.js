// script.js - Version corrigée et améliorée

document.addEventListener('DOMContentLoaded', function () {

    // =========================
    // 1. Confirmation suppression
    // =========================
    const deleteLinks = document.querySelectorAll('.trash');

    deleteLinks.forEach(link => {

        link.addEventListener('click', function (e) {

            e.preventDefault();

            const deleteUrl = this.getAttribute('href');

            const confirmed = confirm(
                '⚠️ Êtes-vous sûr de vouloir supprimer ce contact ? Cette action est irréversible.'
            );

            if (confirmed) {
                window.location.href = deleteUrl;
            }

        });

    });

    // =========================
    // 2. Validation formulaires
    // =========================
    let formModified = false;

    const forms = document.querySelectorAll('form');

    forms.forEach(form => {

        // Détection modification
        const formInputs = form.querySelectorAll(
            'input:not([type="submit"]), textarea, select'
        );

        formInputs.forEach(input => {

            input.addEventListener('input', () => {
                formModified = true;
            });

        });

        // Submit validation
        form.addEventListener('submit', function (e) {

            let errors = [];

            const name = this.querySelector('[name="name"]');
            const email = this.querySelector('[name="email"]');
            const phone = this.querySelector('[name="phone"]');

            // ===== Validation Nom =====
            if (name) {

                if (name.value.trim() === '') {

                    errors.push('Le nom est requis');
                    name.style.borderColor = 'red';

                } else {

                    name.style.borderColor = '';

                }

            }

            // ===== Validation Email =====
            if (email) {

                const emailValue = email.value.trim();

                if (emailValue !== '') {

                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

                    if (!emailRegex.test(emailValue)) {

                        errors.push('Adresse email invalide');
                        email.style.borderColor = 'red';

                    } else {

                        email.style.borderColor = '';

                    }

                }

            }

            // ===== Validation Téléphone =====
            if (phone) {

                const phoneValue = phone.value.trim();

                if (phoneValue !== '') {

                    const phoneRegex = /^[+]?[0-9\s\-()]{10,15}$/;

                    if (!phoneRegex.test(phoneValue)) {

                        errors.push(
                            'Téléphone invalide (10 à 15 chiffres)'
                        );

                        phone.style.borderColor = 'red';

                    } else {

                        phone.style.borderColor = '';

                    }

                }

            }

            // ===== Affichage erreurs =====
            if (errors.length > 0) {

                e.preventDefault();

                showErrors(errors);

                // Focus premier champ invalide
                const firstInvalidField = form.querySelector(
                    'input[style*="red"]'
                );

                if (firstInvalidField) {
                    firstInvalidField.focus();
                }

            } else {

                // Formulaire validé
                formModified = false;

            }

        });

    });

    // =========================
    // 3. Recherche temps réel
    // =========================
    const searchInput = document.getElementById('searchContacts');

    if (searchInput) {

        let timeout;

        searchInput.addEventListener('keyup', function () {

            clearTimeout(timeout);

            timeout = setTimeout(() => {

                const searchTerm = this.value.toLowerCase();

                const tableRows = document.querySelectorAll(
                    '.content.read tbody tr'
                );

                tableRows.forEach(row => {

                    const rowText = row.textContent.toLowerCase();

                    row.style.display = rowText.includes(searchTerm)
                        ? ''
                        : 'none';

                });

            }, 300);

        });

    }

    // =========================
    // 4. Messages succès
    // =========================
    const successMsg = document.querySelector('.success-message');

    if (successMsg) {

        setTimeout(() => {

            successMsg.style.transition = 'opacity 0.5s';
            successMsg.style.opacity = '0';

            setTimeout(() => {

                successMsg.style.display = 'none';

            }, 500);

        }, 3000);

    }

    // =========================
    // 5. Confirmation quitter page
    // =========================
    window.addEventListener('beforeunload', function (e) {

        if (formModified) {

            e.preventDefault();

            e.returnValue =
                'Vous avez des modifications non enregistrées.';

        }

    });

    // =========================
    // 6. Filtrage par date
    // =========================
    const dateFilter = document.getElementById('filterDate');

    if (dateFilter) {

        dateFilter.addEventListener('change', filterByDate);

    }

});

// =====================================
// Fonction affichage erreurs
// =====================================
function showErrors(errors) {

    // Supprimer ancien message
    const oldErrorDiv = document.querySelector('.error-messages');

    if (oldErrorDiv) {
        oldErrorDiv.remove();
    }

    // Création container
    const errorDiv = document.createElement('div');

    errorDiv.className = 'error-messages';

    errorDiv.style.cssText = `
        background-color: #f8d7da;
        color: #721c24;
        padding: 12px;
        margin: 15px 0;
        border: 1px solid #f5c6cb;
        border-radius: 5px;
    `;

    // Liste erreurs
    const errorList = document.createElement('ul');

    errors.forEach(error => {

        const li = document.createElement('li');
        li.textContent = error;

        errorList.appendChild(li);

    });

    errorDiv.appendChild(errorList);

    // Insertion avant formulaire
    const form = document.querySelector('form');

    if (form) {
        form.parentNode.insertBefore(errorDiv, form);
    }

    // Auto disparition
    setTimeout(() => {

        errorDiv.style.transition = 'opacity 0.5s';
        errorDiv.style.opacity = '0';

        setTimeout(() => {

            errorDiv.remove();

        }, 500);

    }, 5000);

}

// =====================================
// Fonction filtre date
// =====================================
function filterByDate(e) {

    const selectedValue = e.target.value;

    const rows = document.querySelectorAll(
        '.content.read tbody tr'
    );

    rows.forEach(row => {

        // Si aucun filtre
        if (!selectedValue) {

            row.style.display = '';
            return;

        }

        const selectedDate = new Date(selectedValue);

        const dateCell = row.cells[5];

        if (!dateCell) return;

        const rowDate = new Date(dateCell.textContent);

        if (
            selectedDate.toDateString() ===
            rowDate.toDateString()
        ) {

            row.style.display = '';

        } else {

            row.style.display = 'none';

        }

    });

}