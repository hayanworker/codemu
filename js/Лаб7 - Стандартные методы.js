// Степени: Math.pow и Math.sqrt
{
 console.log(Math.pow(2, 10)); // 1024
 console.log(Math.sqrt(245)); // 15.652...
 let arr = [4, 2, 5, 19, 13, 0, 10];
 let sum = 0;
 for (let elem of arr) {
  sum += Math.pow(elem, 3);
 }
 console.log(Math.sqrt(sum)); // корень из суммы кубов
}

// Функции округления: round, ceil, floor, toFixed, toPrecision
{
 let num = Math.sqrt(379); // 19.467...
 console.log(Math.round(num)); // 19
 console.log(Math.ceil(num)); // 20
 console.log(Math.floor(num)); // 19
 console.log(num.toFixed(1)); // '19.5'
 console.log(num.toFixed(2)); // '19.47'
 console.log(num.toPrecision(3)); // '19.5'
 let root = Math.sqrt(587);
 let obj = {floor: Math.floor(root), ceil: Math.ceil(root)};
 console.log(obj); // {floor: 24, ceil: 25}
}

// Экстремумы: Math.max и Math.min
{
 console.log(Math.max(4, -2, 5, 19, -130, 0, 10)); // 19
 console.log(Math.min(4, -2, 5, 19, -130, 0, 10)); // -130
}

// Рандом: Math.random
{
 console.log(Math.random()); // дробное число от 0 до 1
 console.log(Math.floor(Math.random() * 100) + 1); // целое от 1 до 100
 let arr = [];
 for (let i = 0; i < 10; i++) {
  arr.push(Math.floor(Math.random() * 100) + 1);
 }
 console.log(arr);
}

// Модули: Math.abs
{
 let a = 3;
 let b = 10;
 console.log(Math.abs(a - b)); // 7
 console.log(Math.abs(b - a)); // 7
}

// Регистр символов: toUpperCase и toLowerCase
{
 console.log('js'.toUpperCase()); // 'JS'
 console.log('JS'.toLowerCase()); // 'js'
}

// Вырезание строк: substr, substring, slice
{
 let str = 'i study javascript';
 console.log(str.substr(2, 5)); // 'study'
 console.log(str.substring(2, 7)); // 'study'
 console.log(str.slice(2, 7)); // 'study'
 console.log(str.substr(8, 10)); // 'javascript'
 console.log(str.substring(8, 18)); // 'javascript'
 console.log(str.slice(-10)); // 'javascript'
}

// Поиск по строкам: includes, startsWith, endsWith, indexOf
{
 let str = 'http://site.ru/index.html';
 console.log(str.includes('site')); // true
 console.log(str.startsWith('http://')); // true
 console.log(str.endsWith('.html')); // true
 console.log(str.indexOf('t')); // 1
 console.log(str.lastIndexOf('t')); // 22
 console.log(str.indexOf('xyz')); // -1
}

// Замена в строках: replace
{
 let str = '1-2-3-4-5';
 console.log(str.replace('-', '.')); // '1.2-3-4-5'
 console.log(str.replaceAll('-', '.')); // '1.2.3.4.5'
 console.log(str.replace(/-/g, '.')); // '1.2.3.4.5'
}

// Разбиение строк: split и join
{
 console.log('1-2-3-4-5'.split('-')); // ['1', '2', '3', '4', '5']
 console.log('12345'.split('')); // ['1', '2', '3', '4', '5']
 let arr = [1, 2, 3, 4, 5];
 console.log(arr.join('-')); // '1-2-3-4-5'
}

// Концевые элементы: shift, pop, push, unshift
{
 let arr = [1, 2, 3];
 console.log(arr.shift()); // 1
 console.log(arr.pop()); // 3
 console.log(arr); // [2]
 arr.push(4, 5, 6);
 console.log(arr); // [2, 4, 5, 6]
 arr.unshift(7, 8);
 console.log(arr); // [7, 8, 2, 4, 5, 6]
}

// Части массивов: slice
{
 let arr = [1, 2, 3, 4, 5];
 console.log(arr.slice(0, 3)); // [1, 2, 3]
 let res = arr.slice(3);
 console.log(res); // [4, 5]
 console.log(arr); // исходный массив не изменился
}

// Вырезание массивов: splice
{
 let arr = [1, 2, 3, 4, 5];
 arr.splice(1, 2);
 console.log(arr); // [1, 4, 5]

 arr = [1, 2, 3, 4, 5];
 arr.splice(3, 0, 'a', 'b', 'c');
 console.log(arr); // [1, 2, 3, 'a', 'b', 'c', 4, 5]

 arr = [1, 2, 3, 4, 5];
 arr.splice(1, 0, 'a', 'b');
 arr.splice(6, 0, 'c');
 arr.splice(8, 0, 'e');
 console.log(arr); // [1, 'a', 'b', 2, 3, 4, 'c', 5, 'e']

 arr = [1, 2, 3, 4, 5];
 arr.splice(1, 1, 'x');
 console.log(arr); // [1, 'x', 3, 4, 5]
}

// Поиск по массивам: includes, find, indexOf
{
 let arr = [1, 2, 3, 4, 3, 5];
 console.log(arr.includes(3)); // true
 console.log(arr.find(elem => elem > 2)); // 3
 console.log(arr.indexOf(3)); // 2
 console.log(arr.lastIndexOf(3)); // 4
 console.log(arr.indexOf(10)); // -1
}

// Ключи объектов: Object.keys
{
 let obj = {a: 1, b: 2, c: 3};
 console.log(Object.keys(obj)); // ['a', 'b', 'c']
}

// Практика на поиск ошибок: сумма и произведение цифр числа
{
 let num = 12345;
 let arr = String(num).split('');
 let sum = 0;
 for (let digit of arr) {
  sum += Number(digit);
 }
 console.log(sum); // 15

 let prod = 1;
 for (let digit of arr) {
  prod *= digit;
 }
 console.log(prod); // 120
}
