



$(document).ready(function() {
    $('.ver-detalles').on('click', function() {
        let targetId = $(this).data('target');
        $(targetId).slideToggle(300); 
        let currentText = $(this).text();
        if (currentText === 'Ver Prevención') {
            $(this).text('Ocultar Prevención');
        } else {
            $(this).text('Ver Prevención');
        }
    });



    $('#contactForm').on('submit', function(event) {
        event.preventDefault();
        event.stopPropagation();
        
        let form = this;
        let isValid = true;
        let formMessage = $('#formMessage');
        formMessage.empty();

        function validateEmail(email) {
            const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
            return re.test(String(email).toLowerCase());
        }

        $(form).find('input[required], textarea[required]').each(function() {
            let $input = $(this);
            let value = $input.val().trim();

            $input.removeClass('is-invalid is-valid');
            if (value === "") {
                $input.addClass('is-invalid');
                isValid = false;
            } else if ($input.attr('id') === 'email' && !validateEmail(value)) {
                $input.addClass('is-invalid');
                isValid = false;
            } else {
                $input.addClass('is-valid');
            }
        });

        if (isValid) {
            formMessage.html('<div class="alert-success-custom">¡Gracias! Tu solicitud ha sido enviada con éxito.</div>');
            $(form)[0].reset();
            
        } else {
            formMessage.html('<div class="alert alert-danger">Por favor, corrige los errores. Todos los campos son obligatorios.</div>');
        }
    });


    $('#submitTest').on('click', function() {
        let score = 0;
        let totalQuestions = 3;
        let answeredQuestions = $('#testForm input[type="radio"]:checked').length;
        let resultDiv = $('#testResult');
        resultDiv.removeClass('d-none').empty();

        if (answeredQuestions < totalQuestions) {
            resultDiv.html('<div class="alert alert-warning">Por favor, responde todas las preguntas.</div>').slideDown();
            return;
        }


        $('#testForm input[type="radio"]:checked').each(function() {
            score += parseInt($(this).val());
        });
        let securityScore = 30 - score; 
        let feedback = '';
        let resultClass = '';



        if (securityScore >= 20) {
            feedback = '¡Felicidades! Tienes una excelente postura de seguridad. Sigue así.';
            resultClass = 'alert-success';
        } else if (securityScore >= 10) {
            feedback = 'Bien, pero hay áreas de mejora. Revisa la sección de Consejos, especialmente sobre contraseñas y 2FA.';
            resultClass = 'alert-info';
        } else {
            feedback = '¡Alerta! Tu seguridad digital necesita atención inmediata. ¡Implementa los consejos de seguridad CRÍTICO!';
            resultClass = 'alert-danger';
        }

        resultDiv.html(`
            <div class="alert ${resultClass}">
                <strong>Puntuación de Seguridad: ${securityScore}/30</strong><br>
                ${feedback}
            </div>
        `).slideDown();
    });


    
    $('#securityTestModal').on('hidden.bs.modal', function () {
        $('#testForm')[0].reset();
        $('#testResult').addClass('d-none').empty();
    });
    
});