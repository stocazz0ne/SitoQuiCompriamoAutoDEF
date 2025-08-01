document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('valuationForm');
    const formResponse = document.getElementById('formResponse');

    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        // Disabilita il pulsante durante l'invio
        const submitButton = form.querySelector('button[type="submit"]');
        submitButton.disabled = true;
        
        // Raccogli i dati del form
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());

        try {
            const response = await fetch('/submit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data)
            });

            const result = await response.json();

            if (result.success) {
                // Mostra messaggio di successo
                formResponse.className = 'alert alert-success';
                formResponse.textContent = 'Grazie! La tua richiesta è stata inviata con successo.';
                form.reset();
            } else {
                throw new Error(result.error || 'Errore durante l\'invio del form');
            }
        } catch (error) {
            // Mostra messaggio di errore
            formResponse.className = 'alert alert-danger';
            formResponse.textContent = 'Si è verificato un errore: ' + error.message;
        } finally {
            // Riabilita il pulsante e mostra il messaggio
            submitButton.disabled = false;
            formResponse.classList.remove('d-none');
        }
    });
});