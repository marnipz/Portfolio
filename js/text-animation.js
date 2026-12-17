// Rotating greetings for the landing section.
$(function () {
    var greetings = [
        "HELLO!",
        "HOLA!",
        "BONJOUR!",
        "CIAO!",
        "KAMUSTA!",
        "你好！",
        "こんにちは！",
        "안녕하세요!"
    ];

    var greetingIndex = 0;
    var greetingElement = $("#greeting");

    function showNextGreeting() {
        greetingElement.fadeOut(350, function () {
            greetingIndex = (greetingIndex + 1) % greetings.length;
            greetingElement.text(greetings[greetingIndex]).fadeIn(350);
        });
    }

    if (greetingElement.length) {
        setInterval(showNextGreeting, 2400);
    }

    // Rotating professional titles (existing behavior).
    var titles = [
        "Database Administrator",
        "Web Application Developer",
        "Data Architect",
        "Freelance"
    ];

    var titleIndex = 0;
    var titleElement = $("#jobs");

    function showNextTitle() {
        titleElement.fadeOut(function () {
            titleElement.html(titles[titleIndex]);
            titleIndex = (titleIndex + 1) % titles.length;
            titleElement.fadeIn();
        });
    }

    if (titleElement.length) {
        setInterval(showNextTitle, 2000);
    }
});
