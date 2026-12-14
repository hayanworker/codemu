// Оператор spread: массив превращается в параметры функции
{
 function func(num1, num2, num3) {
  return num1 + num2 + num3;
 }
 let arr = [1, 2, 3];
 console.log(func(...arr)); // 6
 console.log(func(...[1, 2, 3])); // 6
}

// Более сложные примеры spread: несколько массивов и обычные параметры
{
 function func(num1, num2, num3, num4, num5) {
  return num1 + num2 + num3 + num4 + num5;
 }
 console.log(func(...[1, 2], ...[3, 4, 5])); // 15
 console.log(func(1, 2, ...[3, 4, 5])); // 15
 console.log(func(1, ...[2, 3, 4], 5)); // 15
}

// Экстремальные значения массива через spread
{
 let arr = [1, 2, 3, 4, 5];
 console.log(Math.max(...arr)); // 5
 console.log(Math.min(...arr)); // 1
}

// Слияние массивов через spread
{
 let arr1 = ['a', 'b', 'c'];
 let arr2 = [1, ...arr1, 2, 3];
 console.log(arr2); // [1, 'a', 'b', 'c', 2, 3]
 let copy = [...arr1];
 console.log(copy); // ['a', 'b', 'c']
}

// Разбиение строк через spread
{
 function func(s1, s2, s3, s4, s5) {
  return s1 + '-' + s2 + '-' + s3 + '-' + s4 + '-' + s5;
 }
 console.log(func(...'abcde')); // 'a-b-c-d-e'
 let arr = ['a', ...'123'];
 console.log(arr); // ['a', '1', '2', '3']
}

// Разбиение чисел: число сначала превращаем в строку
{
 let arr = [...String(12345)];
 console.log(arr); // ['1', '2', '3', '4', '5']
}

// Оператор rest: остаток параметров функции в массиве
{
 function func(a, b, ...rest) {
  console.log(a); // 1
  console.log(b); // 2
  console.log(rest); // [3, 4, 5]
 }
 func(1, 2, 3, 4, 5);
 func(1, 2); // rest будет []
 function all(...rest) {
  console.log(rest);
 }
 all(7, 8, 9); // [7, 8, 9]
}

// Сумма чисел с помощью rest
{
 function sum(...nums) {
  let result = 0;
  for (let num of nums) {
   result += num;
  }
  return result;
 }
 console.log(sum(1, 2, 3)); // 6
 console.log(sum(1, 2, 3, 4, 5)); // 15
}

// Массивы в двухмерный через rest
{
 function unite(...arrs) {
  return arrs;
 }
 console.log(unite([1, 2, 3], [4, 5, 6], [7, 8, 9]));
 // [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
}

// Массивы в один через rest и spread
{
 function merge(...arrs) {
  return [].concat(...arrs);
 }
 console.log(merge([1, 2, 3], [4, 5, 6], [7, 8, 9]));
 // [1, 2, 3, 4, 5, 6, 7, 8, 9]
}

// Деструктуризация массивов
{
 let arr = [2025, 12, 31];
 let [year, month, day] = arr;
 console.log(year); // 2025
 console.log(month); // 12
 console.log(day); // 31
}

// Деструктуризация массива из функции
{
 function func() {
  return [2025, 12, 31];
 }
 let [year, month, day] = func();
 console.log(year, month, day); // 2025 12 31
}

// Пропуск элементов массива
{
 let arr = [2025, 12, 31];
 let [, month, day] = arr;
 console.log(month, day); // 12 31
 let [,, last] = arr;
 console.log(last); // 31
}

// Лишние значения массива
{
 let [year, month, day] = [2025, 12];
 console.log(day); // undefined
 let [y, m, d] = [2025, 12, 31, 23, 59, 59];
 console.log(y, m, d); // 2025 12 31
}

// Остаток массива через rest
{
 let arr = [2025, 12, 31, 23, 59, 59];
 let [year, month, day, ...time] = arr;
 console.log(year, month, day); // 2025 12 31
 console.log(time); // [23, 59, 59]
}

// Значения по умолчанию для массивов
{
 let [year, month, day = 1] = [2025, 12];
 console.log(day); // 1
 let [y, m, d = 1] = [2025, 12, 31];
 console.log(d); // 31
}

// Функции по умолчанию для массивов
{
 function func() {
  return (new Date).getDate();
 }
 let [year, month, day = func()] = [2025, 12];
 console.log(day === (new Date).getDate()); // true
}

// Объявление переменных для массивов
{
 let arr = [2025, 12, 31];
 let year;
 let month;
 let day;
 [year, month, day] = arr;
 console.log(year, month, day); // 2025 12 31
}

// Деструктуризация объектов
{
 let obj = {
  year: 2025,
  month: 12,
  day: 31,
 };
 let {year, month, day} = obj;
 console.log(year, month, day); // 2025 12 31
}

// Имена переменных для объектов
{
 let obj = {
  year: 2025,
  month: 12,
  day: 31,
 };
 let {year: y, month: m, day: d} = obj;
 console.log(y, m, d); // 2025 12 31
}

// Значения по умолчанию для объектов
{
 let obj = {
  month: 12,
  day: 31,
 };
 let {year = 2025, month, day} = obj;
 console.log(year, month, day); // 2025 12 31
}

// Переменные и значения по умолчанию для объектов
{
 let obj = {
  month: 12,
  day: 31,
 };
 let {year: y = 2025, month, day} = obj;
 console.log(y, month, day); // 2025 12 31
}

// Объявление переменных для объектов
{
 let obj = {
  year: 2025,
  month: 12,
  day: 31,
 };
 let year, month, day;
 ({year, month, day} = obj);
 console.log(year, month, day); // 2025 12 31
}

// Деструктуризация параметров функций (массивы)
{
 function func(param1, [year, month, day], param2) {
  console.log(param1); // 'str1'
  console.log(year, month, day); // 2025 12 31
  console.log(param2); // 'str2'
 }
 func('str1', [2025, 12, 31], 'str2');
}

// Деструктуризация объектов параметров функций
{
 function func({year, month, day = 1}) {
  console.log(year, month, day); // 2025 12 1
 }
 func({year: 2025, month: 12});
}
