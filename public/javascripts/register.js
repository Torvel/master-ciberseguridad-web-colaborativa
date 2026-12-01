$(document).ready(function () {
    $('#register-submit').click(function () {
        if (validateForm()) {
            $('#form').submit();
        }
    });

    function validateForm() {
        var form = document.forms['reg-form'];
        if (form.elements.username.value === '') {
            alert('Name must be filled out');
            return false;
        }

        var password = form.elements.password.value;
        var passwordCheck = form.elements.passwordCheck.value;
        if (password === '' || passwordCheck === '') {
            alert('Both passwords must be filled out');
            return false;
        }

        if (password !== passwordCheck) {
            alert('Both passwords should be the same');
            return false;
        }

        return true;
    }
});
