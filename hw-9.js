// Задание 1
const h1 = document.querySelector('h1');
const button = document.querySelector('button');
button.addEventListener('click', function() {
    if (h1.style.display = none) {
        h1.style.display = inline;
    } else {
        h1.style.display = none;
    }
});

// Задание 2
const h1 = document.querySelector('h1');
const button = document.querySelector('button');
button.addEventListener('click', function() {
    h1.style.color = 'blue';
});

// Задание 3
const h1 = document.querySelector('h1');
const button = document.querySelector('button');
button.addEventListener('click', function() {
    h1.textContent = 'Привет, мир!';
});

// Задание 4
const allDescriptions = document.querySelectorAll('.description');

allDescriptions.forEach(description => {
   description.textContent = 'Измененный текст';
});

// Задание 5
const complexSelector = document.querySelectorAll('description');

if (complexSelector) {
   complexSelector.textContent = 'Новый текст';
}

// Задание 6
const button = document.querySelector('button');
button.addEventListener('click', function() {
    const newP = document.createElement('p');
    newP.textContent = 'Новый абзац';

    document.body.appendChild(newP);
});

// Задание 7    
const p = document.querySelector('p');
const button = document.querySelector('button');
button.addEventListener('click', function() {
    p.remove()
});
