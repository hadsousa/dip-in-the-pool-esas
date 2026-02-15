document.addEventListener('DOMContentLoaded', function () {
    // 1. Define the IDs of your story parts
    // Make sure these match the IDs in your HTML exactly!
    const partIds = ['part1', 'part2', 'part3', 'part4', 'part5'];

    // 2. Initialize the view
    partIds.forEach((id, index) => {
        const partElement = document.getElementById(id);
        if (!partElement) return; // Skip if ID not found

        // Hide all parts except the first one (index 0)
        if (index !== 0) {
            partElement.style.display = 'none';
        }

        // 3. Create the Navigation Container
        const navContainer = document.createElement('div');
        // 'd-flex' enables flexbox
        // 'mt-5' adds margin top
        // 'mb-3' adds margin bottom
        navContainer.className = "d-flex align-items-center mt-5 mb-3";

        // 4. Create "Previous" Button (for parts 2, 3, 4, 5)
        if (index > 0) {
            const prevBtn = document.createElement('button');
            prevBtn.className = "btn btn-outline-secondary";
            prevBtn.innerHTML = '<i class="bi bi-arrow-left me-2"></i>Previous';
            prevBtn.onclick = () => switchPart(index, index - 1);
            navContainer.appendChild(prevBtn);

            // Push the Next button to the far right
            navContainer.classList.add('justify-content-between');
        } else {
            // If first page, align the single button to the right
            navContainer.classList.add('justify-content-end');
        }

        // 5. Create "Continue" Button (for parts 1, 2, 3, 4)
        if (index < partIds.length - 1) {
            const nextBtn = document.createElement('button');
            nextBtn.className = "btn btn-primary";
            nextBtn.innerHTML = 'Continue <i class="bi bi-arrow-right ms-2"></i>';
            nextBtn.onclick = () => switchPart(index, index + 1);
            navContainer.appendChild(nextBtn);
        }

        // Append the buttons to the bottom of the current part
        partElement.appendChild(navContainer);
    });

    // 6. Function to switch between parts
    function switchPart(currentIndex, targetIndex) {
        const currentPart = document.getElementById(partIds[currentIndex]);
        const targetPart = document.getElementById(partIds[targetIndex]);

        if (currentPart && targetPart) {
            // Hide current
            currentPart.style.display = 'none';
            // Show target
            targetPart.style.display = 'block';

            // Scroll smoothly back to the top of the story title
            // giving the user a fresh start on the new section
            const titleElement = document.getElementById('story-title');
            if (titleElement) {
                titleElement.scrollIntoView({ behavior: 'smooth' });
            }
        }
    }
});