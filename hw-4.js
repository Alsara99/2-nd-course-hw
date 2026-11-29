// Задание 1
let a = 0;
while (a < 2){
    console.log('привет');
    a++;
}

// Задание 2
let b = 1;
while(b <= 5){
    console.log(b);
    b++;
}

// Задание 3
let c = 7;
while(c <= 22){
    console.log(c);
    c++;
}

// Задание 4
const obj = {
    "Коля": '200',
    "Вася": '300',
    "Петя": '400'
}

for (let key in obj) {
    console.log(`${key} — зарплата ${obj[key]} долларов.`);
}

// Задание 5
let n = 1000;
let num = 0;
while (n >= 50){
    n/=2;
    num++;
}
console.log(n)

// Задание 6
let d = 1;
while (d <= 31) {
    if (d==1 || d==7 || d==14|| d==21|| d==28)
        console.log(`Сегодня пятница, ${d}-е число. Необходимо подготовить отчет.`)
    d++;
}
