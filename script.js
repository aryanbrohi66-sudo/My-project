
let buttons = document.querySelectorAll(".orderbtn");

buttons.forEach(function(button) {

    button.addEventListener("click", function() {

        let food = button.getAttribute("data-food");

        alert("Your " + food + " order has been placed!");

    });

});
