//Задание 1
a = 'js'.toUpperCase();

//Задание 2
function newArray(arr, str) {
    newArr = [];

    for (let el in arr) {
        if (arr[el].toLowerCase().includes(str.toLowerCase())) {
            newArr.push(arr[el]);
        }
    }
    
    return newArr;
}

//Задание 3
let num = 32.58884;
console.log(Math.floor(num));
console.log(Math.ceil(num));
console.log(Math.round(num));

//Задание 4
arr = [52, 53, 49, 77, 21, 32];
console.log(Math.min(arr))
console.log(Math.max(arr))

//Задание 5
function randomNum() {
    console.log(Math.floor(Math.random() * 10));
}

//Задание 6
function createArr(num) {
    arr = [];
    length = 0;
    for (let i = 0; length < num/2; i++) {
        newNum = Math.floor(Math.random(0, num) * 10);
        if (newNum <= num) {
            arr.push(newNum);
            length++;
        }
    }
    return arr;
}

//Задание 7
function randomNum(num1, num2) {
    num = Math.floor(Math.random() * 10);
    state = false;
    if ((num > num1 && num > num2) || (num < num1 && num < num2)) {
        for (let i = 0; state = true; i++) {
            num = Math.floor(Math.random() * 10);
            state = true;
        }
    } else {
        return num
    }
}

//Задание 8
console.log(new Date());

//Задание 9
let currentDate = new Date();

let days73 = 73 * 24 * 60 * 60 * 1000;

let result = +currentDate + days73;

let daysAfter73 = new Date(result); 

console.log(daysAfter73);

//Задание 10
function date(obj) {
    const days = ["Воскресенье", "Понедельник", "Вторник", "Среда", "Четверг",
    "Пятница", "Суббота"];
    const months = ["Январь", "Февраль", "Март", "Апрель", "Май", "Июнь",
    "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь"];
    
    let options = {hour: '2-digit', minute:'2-digit', second:'2-digit'};
    
    let fullDate = "Дата: " + obj.getDate() + 
    " " + months[obj.getMonth()].toLowerCase() + 
    " " + obj.getFullYear() + 
    " - это " + days[obj.getDay()].toLowerCase() + ". Время: " + obj.toLocaleTimeString('ru-RU', options); 
    
    return fullDate;
}
