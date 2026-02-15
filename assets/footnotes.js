document.addEventListener('DOMContentLoaded', function () {
    // NEW SELECTOR: Selects any link whose href starts with "#ftnt"
    const footnoteLinks = document.querySelectorAll('a[href^="#ftnt"]');

    footnoteLinks.forEach(link => {
        // Get the ID the link points to (e.g., "#ftnt3")
        const targetId = link.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);

        if (targetElement) {
            // Get the text content of the footnote
            let noteText = targetElement.innerText;

            // Initialize Bootstrap Tooltip on the link itself
            new bootstrap.Tooltip(link, {
                title: noteText,
                placement: 'auto',
                trigger: 'hover focus'
            });

            // Prevent default jump-to-anchor behavior
            link.addEventListener('click', (e) => e.preventDefault());
        }
    });
});