document.addEventListener("DOMContentLoaded", function () {

    const sentenceList = document.getElementById("sentenceList");
    const submitBtn = document.getElementById("submitBtn");
    const resetBtn = document.getElementById("resetBtn");
    const feedback = document.getElementById("feedback");
    const scoreBlock = document.getElementById("scoreBlock");
    const triesBlock = document.getElementById("triesBlock");
    const scoreDisplay = document.getElementById("score");
    const totalDisplay = document.getElementById("total");
    const triesDisplay = document.getElementById("tries");

    const correctOrder = ["e", "b", "g", "d", "c", "f", "a", "h"];
    let attempts = 0;

    const sortable = new Sortable(sentenceList, {
        animation: 150
    });

    // total is dynamic
    const totalSentences = sentenceList.children.length;
    totalDisplay.textContent = totalSentences;

    // shuffle on load
    shuffleItems();

    function shuffleItems() {
        const items = Array.from(sentenceList.children);
        for (let i = items.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            sentenceList.appendChild(items[j]);
            items.splice(j, 1);
        }
    }

    function showConfetti() {
        confetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 }
        });
    }

    function arrangeCorrectly() {
        // rearrange the DOM into correct order
        correctOrder.forEach(id => {
            const item = sentenceList.querySelector(`[data-id="${id}"]`);
            sentenceList.appendChild(item);
        });
    }

    submitBtn.addEventListener("click", function () {

        attempts++;
        triesDisplay.textContent = attempts;

        // show score after first attempt
        if (attempts === 1) {
            scoreBlock.style.display = "block";
            triesBlock.style.display = "block";
        }

        const items = Array.from(sentenceList.children);
        let score = 0;

        items.forEach((item, index) => {
            item.classList.remove("correct", "wrong");

            if (item.dataset.id === correctOrder[index]) {
                item.classList.add("correct");
                score++;
            } else {
                item.classList.add("wrong");
            }
        });

        scoreDisplay.textContent = score;

        if (score === totalSentences) {
            feedback.innerHTML = `
                <div class="alert alert-success">
                    Great 🎉 All sentences are correct!
                </div>`;
            sortable.option("disabled", true);
            showConfetti();
        } else {
            feedback.innerHTML = `
                <div class="alert alert-warning">
                    ${score} of ${totalSentences} correct. Try again!
                </div>`;
        }

        // show correct order after 3 failed attempts
        if (attempts >= 3 && score !== totalSentences) {
            arrangeCorrectly();
            // refresh visuals
            Array.from(sentenceList.children).forEach((item, index) => {
                item.classList.remove("correct", "wrong");
                if (item.dataset.id === correctOrder[index]) {
                    item.classList.add("correct");
                }
            });
            feedback.innerHTML = `
                <div class="alert alert-info">
                    Here is the correct order. Try again to remember it!
                </div>`;
            sortable.option("disabled", true);
            return;
        }
    });

    resetBtn.addEventListener("click", function () {
        sortable.option("disabled", false);
        feedback.innerHTML = "";
        scoreDisplay.textContent = "0";
        scoreBlock.style.display = "none";
        attempts = 0;
        triesDisplay.textContent = "0";

        Array.from(sentenceList.children).forEach(item => {
            item.classList.remove("correct", "wrong");
        });

        shuffleItems();
    });

});