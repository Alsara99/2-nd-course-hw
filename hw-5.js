// Задача 1
function printMin(a, b) {
    if (a > b) {
        return b;
    } else if (a < b) {
        return a;
    } else {
        return a;
    }
}

// Задача 2
function isEqual(a) {
    if (a % 2 == 0) {
        return 'Число четное';
    } else {
        return 'Число нечетное';
    }
}

// Задача 3
function square(a) {
    console.log(a**2);
}

const square = function() {
    return a**2;
}

// Задача 4
function greeting() {
    let userAge = prompt('Сколько вам лет?');
    
    if (userAge < 0) {
        return 'Вы ввели неправильное значение';
    } else if (userAge >= 0 && userAge <= 12) {
        return 'Привет, друг!';
    } else {
        return 'Добро пожаловать!';
    }
}

// Задача 5
function multiply(a, b) {
    if (!isNaN(b) && !isNaN(a)) {
        return a*b
    } else {
        return 'Одно или оба значения не являются числом'
    }
}

// Задача 6
function cube() {
    let userNum = prompt('Введите число');

    if (isNaN(userNum)) {
        return 'Переданный параметр не является числом'
    } else {
        return `${userNum} в кубе равняется ${userNum**3}`
    }
}

// Задача 7
const circle1 = {
    radius: 10,
    getArea() {
        return 3.14 * this.radius**2;
    },
    getPerimeter() {
        return 2 * 3.14 * this.radius;
    } 
}

const circle2 = {
    radius: 15,
    getArea() {
        return 3.14 * this.radius**2;
    },
    getPerimeter() {
        return 2 * 3.14 * this.radius;
    }
}
