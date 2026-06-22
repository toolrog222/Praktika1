// 1
function task1(num) {
    if (num < 0) {
        console.log(`Число ${num} - отрицательное`);
    } else {
        console.log(`Число ${num} - неотрицательное`);
    }
}

// 2
function task2(str) {
    console.log(`Длина строки: ${str.length}`);
}

// 3
function task3(str) {
    console.log(`Последний символ: ${str[str.length - 1]}`);
}

// 4
function task4(num) {
    if (num % 2 === 0) {
        console.log(`Число ${num} - четное`);
    } else {
        console.log(`Число ${num} - нечетное`);
    }
}

// 5
function task5(word1, word2) {
    if (word1[0] === word2[0]) {
        console.log(`Первые буквы совпадают (${word1[0]})`);
    } else {
        console.log(`Первые буквы не совпадают`);
    }
}

// 6
function task6(str) {
    if (str.length > 1) {
        console.log(`Предпоследний символ: ${str[str.length - 2]}`);
    } else {
        console.log(`Строка слишком короткая`);
    }
}

// 7
function task7(num1, num2) {
    if (num2 === 0) {
        console.log('На ноль делить нельзя!');
        return;
    }
    if (num1 % num2 === 0) {
        console.log(`${num1} делится на ${num2} без остатка`);
    } else {
        console.log(`${num1} не делится на ${num2} без остатка`);
    }
}

// 8
function task8() {
    for (let i = 1; i <= 100; i++) {
        console.log(i);
    }
}

// 9
function task9() {
    for (let i = 100; i >= 1; i--) {
        console.log(i);
    }
}

// 10
function task10() {
    let str = 'abcde';
    let arr = str.split('');
    console.log(arr);
}

// 11
function task11() {
    let num = 12345;
    let arr = String(num).split('').map(Number);
    console.log(arr);
}

// 12
function task12() {
    let num = 12345;
    let reversed = String(num).split('').reverse().join('');
    console.log(Number(reversed));
}

// 13
function task13() {
    let arr = [];
    for (let i = 1; i <= 10; i++) {
        arr.push(i);
    }
    console.log(arr);
}

// 14
function task14() {
    let arr = [];
    for (let i = 2; i <= 100; i += 2) {
        arr.push(i);
    }
    console.log(arr);
}

// 15
function task15() {
    let arr = [1.456, 2.125, 3.32, 4.1, 5.34];
    let rounded = arr.map(num => Math.round(num * 10) / 10);
    console.log(rounded);
}