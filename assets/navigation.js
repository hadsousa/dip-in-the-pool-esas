
document.addEventListener('DOMContentLoaded', function () {
    // 1. Array of your 8 new page IDs
    const partIds = ['page1', 'page2', 'page3', 'page4', 'page5', 'page6', 'page7', 'page8'];

    // 2. Check for saved progress (default to 0 if none exist)
    let savedIndex = localStorage.getItem('readingProgress');
    let startingIndex = savedIndex ? parseInt(savedIndex) : 0;

    // 3. Load the initial page WITHOUT scrolling
    showPage(startingIndex, false);

    // 4. Main function to switch pages and render buttons dynamically
    function showPage(index, doScroll = true) {
        // Failsafe: keep index within bounds
        if (index < 0 || index >= partIds.length) return;

        partIds.forEach((id, i) => {
            const partElement = document.getElementById(id);
            if (!partElement) return;

            if (i === index) {
                // SHOW current page
                partElement.style.display = 'block';

                // Clean up any previously created pagination inside this part
                const existingNav = partElement.querySelector('.dynamic-pagination');
                if (existingNav) existingNav.remove();

                // Create the new navigation container (centered, with a small gap between buttons)
                const navContainer = document.createElement('div');
                navContainer.className = "d-flex justify-content-center gap-2 mt-5 mb-4 dynamic-pagination";

                // --- PREVIOUS BUTTON (Outline) ---
                if (index > 0) {
                    const prevBtn = document.createElement('button');
                    prevBtn.className = "btn btn-outline-primary btn-sm px-3";
                    prevBtn.innerText = index; // e.g., If current is page 2 (index 1), previous is "1"
                    prevBtn.onclick = () => showPage(index - 1, true);
                    navContainer.appendChild(prevBtn);
                }

                // --- CURRENT BUTTON (Primary color & Disabled) ---
                const currBtn = document.createElement('button');
                currBtn.className = "btn btn-primary btn-sm px-3";
                currBtn.innerText = index + 1; // 0-based index + 1
                currBtn.disabled = true;
                navContainer.appendChild(currBtn);

                // --- NEXT BUTTON (Outline) ---
                if (index < partIds.length - 1) {
                    const nextBtn = document.createElement('button');
                    nextBtn.className = "btn btn-outline-primary btn-sm px-3";
                    nextBtn.innerText = index + 2; // e.g., If current is page 2, next is "3"
                    nextBtn.onclick = () => showPage(index + 1, true);
                    navContainer.appendChild(nextBtn);
                }

                // Add the buttons to the bottom of the visible page
                partElement.appendChild(navContainer);

            } else {
                // HIDE all other pages
                partElement.style.display = 'none';
            }
        });

        // 5. Save the user's progress
        localStorage.setItem('readingProgress', index);

        // 6. Smoothly scroll to the top ONLY when a button is clicked
        if (doScroll) {
            const titleElement = document.getElementById('story-title');
            if (titleElement) {
                titleElement.scrollIntoView({ behavior: 'smooth' });
            } else {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        }
    }
});
