// Wait until the document is ready
$(document).ready(function() {

    // Welcome message
    alert("Welcome to Sanika's Personal Portfolio!");

    // Smooth scrolling effect
    $("a").click(function() {
        console.log("You clicked: " + $(this).text());
    });

    // Hover effect on navigation links
    $(".nav-links a").hover(
        function() {
            $(this).css("color", "#d4af37");
        },
        function() {
            $(this).css("color", "white");
        }
    );

    // Button click effect
    $(".btn").click(function() {
        console.log("Portfolio button clicked!");
    });

});