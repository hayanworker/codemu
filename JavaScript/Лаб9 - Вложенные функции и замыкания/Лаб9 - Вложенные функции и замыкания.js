// Передача функций параметрами: функцию можно передать и вызвать
{
 function test(func1, func2) {
  console.log(func1); // исходный код функции
  console.log(func1() + func2()); // 3
 }

 test(
  function() {return 1;},
  function() {return 2;}
 );
}

// Именованные функции: передаём имя без скобок
{
 function one() {
  return 1;
 }
 function two() {
  return 2;
 }
 function test(func1, func2) {
  console.log(func1() + func2()); // 3
 }

 test(one, two);
}

// Параметры передаваемых функций и передача числа параметром
{
 function test(func, num) {
  console.log(func(num)); // 9
 }

 test(function(n) {return n * n;}, 3);
}

// Внутренние функции и их область видимости
{
 function outer() {
  let a = 1;
  function inner() {
   let b = 2;
   return a + b;
  }
  console.log(inner()); // 3
 }
 outer();
 console.log(typeof inner); // 'undefined', снаружи inner не видна
}

// Параметры внешней и внутренней функций, одноимённые параметры
{
 function outer(a) {
  function inner(b) {
   console.log(a + b); // 3
  }
  inner(2);
 }
 outer(1);

 function same(x) {
  function inner(x) {
   console.log(x); // 2, свой параметр закрывает внешний
  }
  inner(2);
  console.log(x); // 1
 }
 same(1);
}

// Функция, возвращающая функцию, и её параметры
{
 function test() {
  return function() {
   return '!';
  };
 }
 let func = test();
 console.log(func()); // '!'
 console.log(test()()); // '!'

 function sum(a) {
  return function(b) {
   return a + b;
  };
 }
 console.log(sum(1)(2)); // 3
}

// Любой уровень вложенности
{
 function test(a) {
  return function(b) {
   return function(c) {
    return a + b + c;
   };
  };
 }
 console.log(test(1)(2)(3)); // 6
}

// Функции-коллбэки и именованный коллбэк
{
 function each(arr, callback) {
  let result = [];
  for (let elem of arr) {
   result.push(callback(elem));
  }
  return result;
 }
 function square(num) {
  return num * num;
 }

 console.log(each([1, 2, 3], function(num) {return num + 1;})); // [2, 3, 4]
 console.log(each([1, 2, 3], square)); // [1, 4, 9]
}

// Стрелочные функции
{
 let func1 = (num1, num2) => {
  let result = num1 * num2;
  return result;
 };
 let func2 = (num1, num2) => num1 * num2;
 let func3 = num => num * num;
 let func4 = () => console.log('!!!');

 console.log(func1(2, 3)); // 6
 console.log(func2(2, 3)); // 6
 console.log(func3(4)); // 16
 func4(); // '!!!'
}

// Доступ к внешним переменным и лексическое окружение
{
 let num = 1;
 function test() {
  num++;
  return num;
 }
 console.log(test()); // 2
 console.log(test()); // 3
}

// Введение в замыкания: функция помнит окружение, где создана
{
 function test() {
  let num = 1;
  return function() {
   return num;
  };
 }
 let func = test();
 console.log(func()); // 1, хотя test уже завершилась
}

// Счётчик на замыканиях
{
 function createCounter() {
  let num = 0;
  return function() {
   num++;
   return num;
  };
 }
 let counter1 = createCounter();
 let counter2 = createCounter();

 console.log(counter1()); // 1
 console.log(counter1()); // 2
 console.log(counter2()); // 1, у каждого счётчика своё замыкание
}

// Нюанс: локальная переменная создаётся заново при каждом вызове
{
 function test() {
  let num = 1;
  return function() {
   console.log(num);
   num++;
  };
 }
 test()(); // 1
 test()(); // 1, каждый раз новое замыкание
}

// Нюанс: глобальная переменная общая для всех функций
{
 let num = 1;
 function test() {
  return function() {
   console.log(num);
   num++;
  };
 }
 test()(); // 1
 test()(); // 2
}

// Вызов функции на месте (IIFE) и присваивание в переменную
{
 (function() {
  console.log('!'); // '!'
 })();

 let result = (function() {
  return '!';
 })();
 console.log(result); // '!'

 let sum = 1 + function() {
  return 2;
 }();
 console.log(sum); // 3
}

// Круглые скобки и параметры IIFE
{
 (function() {
  console.log('!'); // '!'
 }());

 (function(num1, num2) {
  console.log(num1 + num2); // 3
 })(1, 2);
}

// Множественные вызовы IIFE
{
 (function(a) {
  return function(b) {
   console.log(a + b); // 3
  };
 })(1)(2);
}

// Подводные камни: точка с запятой перед IIFE
{
 let result1 = 1
 +function() {
  return 2;
 }();
 console.log(result1); // 3

 let result2 = 1;
 +function() {
  return 2;
 }();
 console.log(result2); // 1

 let str = 'a';
 ;(function() {
  console.log('безопасный вызов'); // 'безопасный вызов'
 })();
}

// Замыкания и IIFE: приватная переменная счётчика
{
 let counter = (function() {
  let num = 0;
  return function() {
   num++;
   return num;
  };
 })();
 console.log(counter()); // 1
 console.log(counter()); // 2
}
