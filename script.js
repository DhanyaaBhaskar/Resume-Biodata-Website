
$(document).ready(function() {

    // Welcome message
    console.log("Welcome to my Portfolio Website!");

    // Smooth heading animation
    $(".container h1").hide().fadeIn(1000);

    // Contact form validation
    $("#contactForm").submit(function(event) {

        event.preventDefault();

        let name = $("#name").val().trim();
        let email = $("#email").val().trim();
        let message = $("#message").val().trim();

        if (name === "" || email === "" || message === "") {
            $("#response").text("Please fill all fields.");
        } else {
            $("#response").text(
                "Thank you, " + name + "! Your form is validated."
            );

            $("#contactForm")[0].reset();
        }
    });

});
