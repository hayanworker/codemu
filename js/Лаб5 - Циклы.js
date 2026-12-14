// Введение: цикл повторяет код, счетчик i считает итерации
{
 let i = 0;
 while (i < 3) {
  console.log('итерация', i);
  i++;
 }
}

// Цикл for-of: перебор элементов массива
{
 let arr = ['a', 'b', 'c', 'd', 'e'];
 for (let elem of arr) {
  console.log(elem);
 }
}

// Цикл for-in: перебор ключей и значений объекта
{
 let obj = {x: 1, y: 2, z: 3};
 for (let key in obj) {
  console.log(key, obj[key]);
 }
}

// Цикл while: выполняется, пока условие истинно
{
 let i = 0;
 while (i <= 5) {
  console.log(i);
  i++;
 }
}

// Цикл for: счетчик, условие и шаг в одной строке
{
 for (let i = 1; i <= 5; i++) {
  console.log(i);
 }
 for (let i = 10; i >= 6; i--) {
  console.log(i);
 }
}

// Цикл for для массивов: обращение к элементам по ключу
{
 let arr = [1, 2, 3, 4, 5];
 for (let i = 0; i < arr.length; i++) {
  console.log(arr[i] ** 2);
 }
}

// Условия в циклах: if внутри цикла выводит только четные
{
 for (let i = 0; i <= 10; i++) {
  if (i % 2 === 0) {
   console.log(i);
  }
 }
}

// Накопление суммы чисел: сумма от 1 до 100
{
 let sum = 0;
 for (let i = 1; i <= 100; i++) {
  sum += i;
 }
 console.log(sum); // 5050
}

// Накопление суммы элементов: сумма элементов массива
{
 let arr = [1, 2, 3, 4, 5];
 let sum = 0;
 for (let elem of arr) {
  sum += elem;
 }
 console.log(sum); // 15
 console.log(sum / arr.length); // 3 (среднее арифметическое)
}

// Формирование строк: накопление строки в цикле
{
 let str = '';
 for (let i = 1; i <= 5; i++) {
  str += i;
 }
 console.log(str); // '12345'
 let line = '';
 for (let i = 0; i < 5; i++) {
  line += '-';
 }
 console.log(line); // '-----'
}

// Цифры числа: перебор цифр через строку
{
 let num = 12345;
 let sum = 0;
 for (let digit of String(num)) {
  sum += Number(digit);
 }
 console.log(sum); // 15
}

// Необязательность фигурных скобок: для одной команды
{
 let arr = [1, 2, 3];
 for (let elem of arr) console.log(elem);
 for (let i = 0; i < 3; i++)
  if (i !== 1) console.log(i);
}

// Проблема необязательности скобок: без них в цикл входит одна строка
{
 for (let i = 0; i < 3; i++)
  console.log('в цикле', i);
 console.log('после цикла'); // выполнится один раз
}

// Инструкция break: прерывание цикла
{
 let arr = [1, 2, 3, 4, 5];
 for (let elem of arr) {
  if (elem === 3) {
   break;
  }
  console.log(elem); // 1, 2
 }
}

// Инструкция continue: переход к следующей итерации
{
 for (let i = 1; i <= 6; i++) {
  if (i % 2 === 0) {
   continue;
  }
  console.log(i); // 1, 3, 5
 }
}

// Вложенные циклы: таблица умножения
{
 for (let i = 1; i <= 3; i++) {
  let row = '';
  for (let j = 1; j <= 3; j++) {
   row += i * j + ' ';
  }
  console.log(row);
 }
}

// Вложенные циклы и область видимости: счетчики внешнего и внутреннего
{
 for (let i = 0; i < 2; i++) {
  for (let j = 0; j < 2; j++) {
   console.log(i, j);
  }
 }
}

// Область видимости: let в цикле виден только внутри цикла
{
 let total = 0;
 for (let i = 0; i < 3; i++) {
  let square = i * i;
  total += square;
 }
 console.log(total); // 5
 console.log(typeof i); // 'undefined'
}

// Заполнение массивов: добавление элементов в цикле
{
 let arr = [];
 for (let i = 1; i <= 5; i++) {
  arr.push(i);
 }
 console.log(arr); // [1, 2, 3, 4, 5]
 let matrix = [];
 for (let i = 0; i < 2; i++) {
  matrix.push([]);
  for (let j = 0; j < 3; j++) {
   matrix[i].push(j);
  }
 }
 console.log(matrix); // [[0, 1, 2], [0, 1, 2]]
}

// Изменение массивов: правка элементов по ключу
{
 let arr = [1, 2, 3, 4, 5];
 for (let i = 0; i < arr.length; i++) {
  arr[i] = arr[i] ** 2;
 }
 console.log(arr); // [1, 4, 9, 16, 25]
}

// Заполнение объектов: добавление ключей в цикле
{
 let keys = ['a', 'b', 'c'];
 let obj = {};
 for (let i = 0; i < keys.length; i++) {
  obj[keys[i]] = i + 1;
 }
 console.log(obj); // {a: 1, b: 2, c: 3}
}

// Изменение объектов: правка значений по ключу
{
 let obj = {a: 1, b: 2, c: 3};
 for (let key in obj) {
  obj[key] = obj[key] * 10;
 }
 console.log(obj); // {a: 10, b: 20, c: 30}
}

// Работа с флагами: проверка, есть ли элемент в массиве
{
 let arr = [1, 2, 3, 4, 5];
 let flag = false;
 for (let elem of arr) {
  if (elem === 3) {
   flag = true;
   break;
  }
 }
 console.log(flag); // true
}

// Советы по написанию и отладке кода: console.log внутри цикла
{
 let arr = [1, 2, 3];
 let sum = 0;
 for (let elem of arr) {
  sum += elem;
  console.log('elem:', elem, 'sum:', sum);
 }
}

// Практика на поиск ошибок: счетчик не должен выходить за массив
{
 let arr = ['x', 'y', 'z'];
 for (let i = 0; i < arr.length; i++) {
  console.log(arr[i]);
 }
}

// Практика: найти минимум и количество четных элементов
{
 let arr = [5, 8, 2, 9, 4];
 let min = arr[0];
 let count = 0;
 for (let elem of arr) {
  if (elem < min) {
   min = elem;
  }
  if (elem % 2 === 0) {
   count++;
  }
 }
 console.log(min, count); // 2 3
}
