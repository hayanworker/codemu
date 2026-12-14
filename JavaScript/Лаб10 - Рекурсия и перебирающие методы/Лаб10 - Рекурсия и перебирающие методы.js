// Введение в рекурсию: вывод чисел от 1 до 10
{
 let i = 1;
 function func() {
  console.log(i);
  i++;
  if (i <= 10) {
   func();
  }
 }
 func();
}

// Рекурсия с параметром: вывод элементов массива через shift
{
 function func(arr) {
  console.log(arr.shift(), arr);
  if (arr.length != 0) {
   func(arr);
  }
 }
 func([1, 2, 3]);
}

// Сумма элементов массива при рекурсии
{
 function getSum(arr) {
  let sum = arr.shift();
  if (arr.length !== 0) {
   sum += getSum(arr);
  }
  return sum;
 }
 console.log(getSum([1, 2, 3])); // 6
}

// Рекурсия и многомерные структуры: вывод примитивов
{
 function func(arr) {
  for (let elem of arr) {
   if (typeof elem == 'object') {
    func(elem);
   } else {
    console.log(elem);
   }
  }
 }
 func([1, [2, 7, 8], [3, 4, [5, [6, 7]]]]);
}

// Рекурсия для объекта произвольной вложенности
{
 function func(obj) {
  for (let key in obj) {
   if (typeof obj[key] == 'object') {
    func(obj[key]);
   } else {
    console.log(obj[key]);
   }
  }
 }
 func({a: 1, b: {c: 2, d: 3}, f: {g: 5, k: {l: 7, m: {n: 8}}}});
}

// Разворачивание многомерного массива в одномерный
{
 function flat(arr) {
  let res = [];
  for (let elem of arr) {
   if (typeof elem == 'object') {
    res = res.concat(flat(elem));
   } else {
    res.push(elem);
   }
  }
  return res;
 }
 console.log(flat([1, [2, 7, 8], [3, 4, [5, [6, 7]]]]));
 // [1, 2, 7, 8, 3, 4, 5, 6, 7]
}

// Сумма элементов многомерного массива
{
 function func(arr) {
  let sum = 0;
  for (let elem of arr) {
   if (typeof elem == 'object') {
    sum += func(elem);
   } else {
    sum += elem;
   }
  }
  return sum;
 }
 console.log(func([1, [2, 7, 8], [3, 4, [5, [6, 7]]]])); // 43
}

// Слияние строк многомерного массива в одну строку
{
 function func(arr) {
  let str = '';
  for (let elem of arr) {
   if (typeof elem == 'object') {
    str += func(elem);
   } else {
    str += elem;
   }
  }
  return str;
 }
 console.log(func(['a', ['b', 'c'], ['d', ['e', ['f']]]])); // 'abcdef'
}

// Манипуляции со структурами: добавление '!' к элементам
{
 function func(arr) {
  for (let i = 0; i < arr.length; i++) {
   if (typeof arr[i] == 'object') {
    arr[i] = func(arr[i]);
   } else {
    arr[i] = arr[i] + '!';
   }
  }
  return arr;
 }
 console.log(func([1, [2, 7, 8], [3, 4, [5, 6]]]));
}

// Метод map: создание нового массива из результатов коллбэка
{
 let arr = [1, 2, 3, 4, 5];
 let res = arr.map(function(elem) {
  return elem * elem;
 });
 console.log(res); // [1, 4, 9, 16, 25]
 console.log(arr.map(elem => elem * 2)); // [2, 4, 6, 8, 10]
 console.log(arr.map((elem, index) => elem * index)); // [0, 2, 6, 12, 20]
 console.log(['123', '456'].map(str => str.split('').map(Number)));
 // [[1, 2, 3], [4, 5, 6]]
}

// Метод forEach: перебор массива без создания нового
{
 let arr = [1, 2, 3, 4, 5];
 let sum = 0;
 arr.forEach(function(elem, index) {
  console.log(index, elem);
  sum += elem * elem;
 });
 console.log(sum); // 55
}

// Метод filter: оставляет элементы, для которых коллбэк вернул true
{
 let arr = [-3, 1, 7, 12, -8, 5];
 console.log(arr.filter(elem => elem > 0)); // [1, 7, 12, 5]
 console.log(arr.filter(elem => elem > 0 && elem < 10)); // [1, 7, 5]
 console.log(arr.filter((elem, index) => elem * index < 30));
 console.log([1, 2, [3, 4], 5].filter(elem => !Array.isArray(elem)));
 // [1, 2, 5]
}

// Метод every: все ли элементы удовлетворяют условию
{
 let arr = [1, 2, 3, 4];
 console.log(arr.every(elem => elem > 0)); // true
 console.log(arr.every((elem, index) => elem * index < 5)); // false
}

// Метод some: есть ли хотя бы один подходящий элемент
{
 let arr = [2, 4, 6, 8];
 console.log(arr.some(elem => elem % 2 == 0)); // true
 console.log(arr.some((elem, index) => elem * index > 30)); // true
}

// Методы find, findIndex, findLast, findLastIndex: поиск по условию
{
 let arr = [1, 5, 8, 12, 3, 20];
 console.log(arr.find(elem => elem > 6)); // 8
 console.log(arr.findIndex(elem => elem > 6)); // 2
 console.log(arr.findLast(elem => elem > 6)); // 20
 console.log(arr.findLastIndex(elem => elem > 6)); // 5
 console.log(arr.find(elem => elem > 100)); // undefined
}

// Методы reduce и reduceRight: свертка массива в одно значение
{
 let arr = [1, 2, 3, 4, 5];
 let sum = arr.reduce(function(res, elem) {
  return res + elem;
 }, 0);
 console.log(sum); // 15
 console.log(arr.reduce((res, elem) => res * elem, 1)); // 120
 console.log(['a', 'b', 'c'].reduceRight((res, elem) => res + elem)); // 'cba'
}
