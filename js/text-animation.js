// Animated multilingual greeting + rotating professional titles.
document.addEventListener("DOMContentLoaded", function () {
    const greetings = [
        "HELLO!",
        "HOLA!",
        "BONJOUR!",
        "CIAO!",
        "KAMUSTA!",
        "你好！",
        "こんにちは！",
        "안녕하세요!",
        "GUTEN TAG!",
        "مرحبا!"
    ];

    const greetingElement = document.getElementById("greeting");

    // Type each greeting, pause, erase it, then type the next one.
    if (greetingElement) {
        let greetingIndex = 0;
        let characterIndex = 0;
        let deleting = false;

        function typeGreeting() {
            const currentGreeting = Array.from(greetings[greetingIndex]);
            greetingElement.textContent = currentGreeting
                .slice(0, characterIndex)
                .join("");

            let delay = deleting ? 65 : 115;

            if (!deleting && characterIndex === currentGreeting.length) {
                deleting = true;
                delay = 1500;
            } else if (deleting && characterIndex === 0) {
                deleting = false;
                greetingIndex = (greetingIndex + 1) % greetings.length;
                delay = 350;
            }

            characterIndex += deleting ? -1 : 1;
            window.setTimeout(typeGreeting, delay);
        }

        greetingElement.textContent = "";
        typeGreeting();
    }

    // Keep the existing rotating job-title animation.
    if (window.jQuery) {
        const titles = [
            "FREELANCER",
            "WEB APPLICATION DEVELOPER",
            "SQL DEVELOPER",
            "DATA ANALYST",
            "DATABASE ADMINISTRATOR",
            "BUSINESS INTELLIGENCE DEVELOPER",
            "SOFTWARE ENGINEER"
        ];
        let titleIndex = 0;
        const titleElement = window.jQuery("#jobs");

        if (titleElement.length) {
            window.setInterval(function () {
                titleElement.fadeOut(250, function () {
                    titleElement.text(titles[titleIndex]);
                    titleIndex = (titleIndex + 1) % titles.length;
                    titleElement.fadeIn(250);
                });
            }, 2500);
        }
    }
});
