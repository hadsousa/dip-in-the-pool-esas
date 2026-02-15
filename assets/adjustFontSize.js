let currentFontSize = 1.1; // rem
function adjustFontSize(change) {
    const content = document.getElementById('story-content');
    currentFontSize += (change * 0.1);
    // Limit range
    if (currentFontSize < 0.8) currentFontSize = 0.8; if (currentFontSize > 3.0) currentFontSize = 3.0;

    content.style.fontSize = currentFontSize + 'rem';
}
