// Задание 1
let arr1 = [1, 5, 4, 10, 0, 3];

for(let i = 0; i < arr1.length; i++){
    console.log(arr1[i]);
    if (arr1[i] === 10) break;
}

// Задание 2
let arr2 = [1, 5, 4, 10, 0, 3];
console.log(arr2.indexOf(4));

// Задание 3
let arr3 = [1, 3, 5, 10, 20];
console.log(arr3.join(' '));

// Задание 4
let arr4 = []
for(let i = 0; i < 3; i++){
    arr = [];
    for(let a = 0; a < 3; a++){
        arr.push(1);
    }
    arr4.push(arr);
}
console.log(arr4);

// Задание 5
let arr5 = [1, 1, 1];
arr5.push(2, 2, 2);
console.log(arr5);

// Задание 6
let arr6 = [9, 8, 7, 'a', 6, 5];
arr6.sort();
arr6.pop();
console.log(arr6);

// Задание 7
let arr7 = [9, 8, 7, 6, 5];
let userChoice = prompt('Введите число: ');
if (arr7.icnludes(userChoice)){
    alert('Угадал')
} else{
    alert('Не угадал')
}

// Задание 8
string = 'abcdef';
console.log(string.split('').reverse().join(''));

// Задание 9
let arr9 = [[1, 2, 3],[4, 5, 6]];
let result = []
for (let arr of arr9){
    for (let i = 0; i < arr.length; i++){
        result.push(arr[i]);   
    }
}
console.log(result);

// Задание 10
let arr10 = [1, 5, 3, 2, 4, 7, 9, 8, 10, 6];
for (let i = 0; i < arr10.length; i++){
    if(i + 1 < arr10.length) console.log(arr10[i] + arr10[i + 1]);
}

// Задание 11
function arrSqaure(arr) {
    let result = arr.map(num => num ** 2);
    return(result);
}
console.log(arrSqaure([1, 2, 3]));

// Задание 12
function arrLength(arr) {
    let result = arr.map(str => str = str.length);
    return(result);
}
console.log(arrLength(['asd', 'asdasd', 'asdasdasd']));

// Задание 13
function arrNegative(arr) {
    let result = arr.filter(num => num < 0);
    return(result);
}
console.log(arrNegative([1, 2, -2, -4, 0]));

// Задание 14
let arr14 = [];

for (let i = 0; i < 10; i++){
    arr14.push(Math.floor(Math.random() * 10));
}
let newArr14 = arr14.filter(num => num % 2 == 0);
console.log(arr14, newArr14);

// Задание 15
let arr15 = [];

for (let i = 0; i < 6; i++){
    arr15.push(Math.floor(Math.random() * 10));
}
let sum = arr15.reduce((acc, cur) => acc + cur, 0);
console.log(sum/arr15.length);
