// Введение: создание и вызов функции (в том числе до объявления)
{
 func(); // '!'
 function func() {
  console.log('!');
 }
}

// Параметры функции: несколько, переменная в параметре, по умолчанию
{
 function sum(num1, num2 = 0) {
  console.log(num1 + num2);
 }
 let param = 2;
 sum(param, 3); // 5
 sum(param); // 2
}

// Инструкция return и последовательный вызов функций
{
 function square(num) {
  return num ** 2;
 }
 function sum(num1, num2) {
  return num1 + num2;
 }
 let res = square(3);
 console.log(res); // 9
 console.log(square(2) + square(3)); // 13
 console.log(square(square(2))); // 16
 console.log(sum(square(2), square(3))); // 13
}

// Тонкое место return: после него код функции не выполняется
{
 function func(num) {
  if (num >= 0) {
   return '+++';
  } else {
   return '---';
  }
  console.log('!'); // никогда не выполнится
 }
 console.log(func(3)); // '+++'
 console.log(func(-3)); // '---'
}

// Цикл и return: выход из цикла и функции сразу
{
 function count(arr) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
   sum += arr[i];
   if (sum >= 10) {
    return i + 1;
   }
  }
 }
 console.log(count([1, 2, 3, 4, 5])); // 4
}

// Флаги в функциях: неявный флаг через return
{
 function isPositive(arr) {
  for (let elem of arr) {
   if (elem < 0) {
    return false;
   }
  }
  return true;
 }
 console.log(isPositive([1, 2, 3])); // true
 console.log(isPositive([1, -2, 3])); // false
}

// Логические операторы в функциях: возвращаем сразу условие
{
 function isGreater(a, b) {
  return a > b;
 }
 console.log(isGreater(3, 2)); // true
 console.log(isGreater(2, 3)); // false
}

// Глобальные переменные: видны внутри функции и меняются при вызове
{
 let num = 1;
 function func1() {
  console.log(num);
  num++;
 }
 function func2() {
  console.log(num);
 }
 func1(); // 1
 func2(); // 2
}

// Локальные переменные: видны только внутри функции
{
 function func() {
  let num = 5;
  return num;
 }
 console.log(func()); // 5
 try {
  console.log(num);
 } catch (e) {
  console.log(e.name); // 'ReferenceError'
 }
}

// Совпадение имен переменных: с let - локальная, без let - глобальная
{
 let num = 1;
 function withLet() {
  let num = 2;
 }
 function withoutLet() {
  num = 3;
 }
 console.log(num); // 1
 withLet();
 console.log(num); // 1
 withoutLet();
 console.log(num); // 3
}

// Глобальные переменные и параметры: параметр - локальная переменная
{
 function func(num) {
  num = 5;
  console.log(num); // 5
 }
 let num = 1;
 func(num);
 console.log(num); // 1
}

// Параметры-объекты: передаются по ссылке и меняются снаружи
{
 function func(arr) {
  arr[0] = '!';
 }
 let arr = [1, 2, 3];
 func(arr);
 console.log(arr); // ['!', 2, 3]
}

// Функция как переменная: код функции, копия, затирание имени
{
 function func() {
  return '!';
 }
 console.log(func()); // '!'
 console.log(func); // исходный код функции
 let test = func;
 console.log(test()); // '!'
 func = 'string';
 console.log(func); // 'string'
 console.log(test()); // '!'
}

// Типы объявлений: Function Declaration и Function Expression
{
 function declared() {
  console.log('declaration');
 }
 let expressed = function() {
  console.log('expression');
 };
 declared(); // 'declaration'
 expressed(); // 'expression'
}

// Разница объявлений: Declaration доступна до места объявления
{
 early(); // 'works'
 function early() {
  console.log('works');
 }
 try {
  late();
 } catch (e) {
  console.log(e.name); // 'ReferenceError'
 }
 let late = function() {
  console.log('late');
 };
}

// Нюансы функциональных выражений: функция внутри выражения
{
 let str = 'str' + function() {return 3;};
 console.log(str); // 'strfunction() {return 3;}'
 +function() {
  console.log('не вызвана');
 };
 (function() {
  console.log('не вызвана');
 });
}

// Функция с именем, но Function Expression: имя снаружи недоступно
{
 +function hidden() {
  console.log('!');
 };
 try {
  hidden();
 } catch (e) {
  console.log(e.name); // 'ReferenceError'
 }
}

// Именованные функциональные выражения: имя доступно внутри функции
{
 let test = function func(n) {
  console.log(n); // 3, 2, 1
  if (n > 1) {
   func(n - 1);
  }
 };
 test(3);
}

// Как проверить тип функции: вызов до определения
{
 try {
  test();
 } catch (e) {
  console.log('Function Expression'); // вызов невозможен
 }
 let test = function() {
  console.log('!');
 };
}

// Выражение слева и справа: что делает функцию выражением
{
 try {
  plus();
 } catch (e) {
  console.log('Function Expression'); // плюс слева
 }
 +function plus() {
  console.log('!');
 }
 other(); // 'Declaration' - +1 справа ничего не меняет
 function other() {
  console.log('Declaration');
 } + 1;
}

// Массив с функциями: вызов по индексу и в цикле
{
 let arr = [
  function() {console.log('1')},
  function() {console.log('2')},
 ];
 arr[0](); // '1'
 for (let func of arr) {
  func();
 }
}

// Объект с функциями: вызов по ключу
{
 let math = {
  square: function(num) {return num * num},
  cube: function(num) {return num * num * num},
 };
 console.log(math.square(2)); // 4
 console.log(math.cube(2)); // 8
}
