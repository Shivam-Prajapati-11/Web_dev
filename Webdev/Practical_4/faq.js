const toggleBtn = document.getElementById('toggleTheme');
const body = document.body;

// Toggle dark mode on button click
toggleBtn.addEventListener('click', function () {
    body.classList.toggle('dark-mode');
});

// Get all question elements
const questions = document.querySelectorAll('.question');

questions.forEach(function (question) {
    question.addEventListener('click', function () {
        // Get the next element (the answer)
        const answer = question.nextElementSibling;

        // Hide all other answers
        document.querySelectorAll('.answer').forEach(function (a) {
            if (a !== answer) {
                a.classList.remove('show');
            }
        });

        // Toggle the selected answer
        answer.classList.toggle('show');
    });
});