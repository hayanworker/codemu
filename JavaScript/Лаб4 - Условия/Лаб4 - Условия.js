// Конструкция if-else и операторы больше и меньше
{
 let test = 1;
 if (test > 0) {
  console.log('+++'); // сработает это
 } else {
  console.log('---');
 }
 test = 0;
 console.log(test > 0, test >= 0, test < 0, test <= 0);
 // false true false true
}

// Проверка на равенство и неравенство, сравнение переменных
{
 let test = 0;
 if (test == 0) { console.log('равно нулю'); } // сработает это
 if (test != 10) { console.log('не равно 10'); } // сработает это
 let test1 = 1;
 let test2 = 2;
 if (test2 > test1) {
  console.log('test2 больше'); // сработает это
 } else if (test2 == test1) {
  console.log('равны');
 } else {
  console.log('test1 больше');
 }
}

// Равенство строк, строк и чисел
{
 if ('abc' == 'abc') { console.log('строки равны'); } // сработает это
 if ('3' == 3) { console.log('строка 3 равна числу 3'); } // сработает это
}

// Равенство и неравенство по значению и типу (=== и !==)
{
 console.log('3' == 3, '3' === 3); // true false
 console.log('3' === '3', 3 === 3, 2 === 3); // true true false
 console.log(3 != 3, '3' != 3); // false false
 console.log(3 !== 3, '3' !== 3); // false true
}

// Логическое И, логическое ИЛИ, приоритет и группировка условий
{
 let num = 3;
 if (num > 0 && num < 10) { console.log('от 0 до 10'); } // сработает это
 let num1 = 10;
 let num2 = -5;
 if (num1 > 0 || num2 > 0) { console.log('одно больше 0'); } // сработает
 if (num > 0 && num < 5 || num > 10 && num < 20) {
  console.log('&& выполняется раньше ||'); // сработает это
 }
 if ((num > 0 && num < 5) || (num > 10 && num < 20)) {
  console.log('то же самое со скобками'); // сработает это
 }
 if (num > 0 && (num1 == 3 || num1 == 10)) {
  console.log('скобки меняют порядок'); // сработает это
 }
}

// Инвертирование логических выражений (оператор !)
{
 let num = 7;
 if (num <= 0 || num >= 5) { console.log('инверсия вручную'); } // сработает
 if (!(num > 0 && num < 5)) { console.log('инверсия через !'); } // сработает
}

// Условия с булевыми значениями и их сравнение
{
 let test = true;
 if (test === true) { console.log('test равен true'); } // сработает это
 console.log(1 == true, 0 == true); // true false
 console.log(Boolean(1) == true); // true
 console.log('' == false, undefined == true, 3 * 'a' == true);
 // true false false
}

// Сокращенная форма проверки на истину и на ложь
{
 let test = true;
 if (test) { console.log('вместо test == true'); } // сработает это
 test = false;
 if (!test) { console.log('вместо test === false'); } // сработает это
}

// Общая сокращенная форма проверки (истина и ложь у разных типов)
{
 let values = [3, 'abc', '', 3 * 'abc', null, false, undefined, 0, '0', -1];
 for (let value of values) {
  if (value) {
   console.log(value, 'истина');
  } else {
   console.log(value, 'ложь');
  }
 }
}

// Сложные условия в сокращенной форме
{
 let test1 = true;
 let test2 = false;
 if (test1 && test2) {
  console.log('оба истинны');
 } else {
  console.log('не оба истинны'); // сработает это
 }
 if (test1 || test2) { console.log('хотя бы один'); } // сработает это
 if (test1 && !test2) { console.log('первый да, второй нет'); } // сработает
}

// Необязательность else и необязательность фигурных скобок
{
 let test = 1;
 if (test == 1) { console.log('+++'); } // else нет, это нормально
 if (test === 1) console.log('в одну строку'); else console.log('--');
}

// Проблема необязательности фигурных скобок
{
 let test = -3;
 if (test > 0)
  console.log(test);
  console.log('+++'); // выведется всегда, она вне условия
 if (test > 0) {
  console.log(test);
  console.log('+++'); // со скобками обе строки внутри условия
 }
}

// Конструкция else if
{
 let num = 5;
 if (num == 1) {
  console.log('value1');
 } else if (num == 2) {
  console.log('value2');
 } else {
  console.log('неверное значение переменной num'); // сработает это
 }
 let day = 15;
 if (day >= 1 && day <= 10) {
  console.log('первая декада');
 } else if (day <= 20) {
  console.log('вторая декада'); // сработает это
 } else if (day <= 31) {
  console.log('третья декада');
 }
}

// Вложенные конструкции if-else
{
 let num = 56;
 if (num >= 10 && num <= 99) {
  let sum = Math.floor(num / 10) + num % 10;
  if (sum <= 9) {
   console.log('сумма цифр однозначна');
  } else {
   console.log('сумма цифр двухзначна', sum); // 11
  }
 }
}

// Конструкция switch-case и необязательность break
{
 let num = 1;
 switch (num) {
  case 1:
   console.log('value1');
   break;
  case 2:
   console.log('value2');
   break;
  default:
   console.log('incorrect value');
 }
 switch (num) {
  case 1:
   console.log(1); // сработает это
  case 2:
   console.log(2); // сработает и это, так как нет break
 }
 let res;
 switch (num) {
  case 1:
  case 2:
   res = 'a';
   break;
  case 3:
   res = 'b';
   break;
 }
 console.log(res); // 'a'
}

// Тернарный оператор
{
 let age = 17;
 let adult = age >= 18 ? true : false;
 console.log(adult); // false
}

// Логические операции вне if и функция confirm (заменена значением)
{
 console.log(1 == 1, 1 == 2); // true false
 let a = 2 * (3 - 1);
 let b = 6 - 2;
 let result = a == b;
 console.log(result); // true
 let ok = true;
 if (ok) { console.log('вы ответили да'); } else { console.log('нет'); }
}

// Область видимости переменных в if-else и ее нюансы
{
 if (true) {
  let inner = '!';
 }
 console.log(typeof inner); // 'undefined', снаружи не видна
 let res = 1;
 if (true) {
  res = 2;
 }
 console.log(res); // 2
 let res2 = 1;
 if (true) {
  let res2 = 2;
  console.log(res2); // 2
 }
 console.log(res2); // 1, снаружи другая переменная
}

// Проверка частей часа
{
 let min = 10;
 if (min >= 0 && min <= 14) { console.log('1 четверть'); } // сработает
 if (min >= 15 && min <= 29) { console.log('2 четверть'); }
 if (min >= 30 && min <= 44) { console.log('3 четверть'); }
}

// Проверка длины строк и массивов
{
 let str = '12345';
 if (str.length >= 3) { console.log('3 символа или больше'); } // сработает
 let arr = [1, 2, 3];
 if (arr.length === 3) { console.log(arr[0] + arr[1] + arr[2]); } // 6
}

// Проверка символов строки и цифр числа
{
 let str = '12345';
 if (str[0] == 1) { console.log('первый символ 1'); } // сработает это
 let last = str[str.length - 1];
 if (last == 5) { console.log('последний символ 5'); } // сработает это
 let num = 12345;
 console.log(num[0]); // undefined, у числа нет символов
 let first = String(num)[0];
 if (first == 1 || first == 2) { console.log('цифра 1 или 2'); } // сработает
}

// Проверка остатка от деления
{
 let a = 10;
 let b = 3;
 let rest = a % b;
 console.log(rest); // 1
 if (rest === 0) {
  console.log('делится нацело');
 } else {
  console.log('делится с остатком ' + rest); // сработает это
 }
 if (a % 2 === 0) { console.log('четное'); } // сработает это
}

// Практика на поиск ошибок
{
 console.log('1' + '2' === 3); // false, склеились строки
 console.log(Number('1') + Number('2') === 3); // true
 console.log(String(123)[0] === '1'); // true, у числа нет индексов
}

// Практика на условия if-else
{
 let month = 7;
 if (month == 12 || month <= 2) {
  console.log('зима');
 } else if (month <= 5) {
  console.log('весна');
 } else if (month <= 8) {
  console.log('лето'); // сработает это
 } else {
  console.log('осень');
 }
 let str = '123033';
 let left = Number(str[0]) + Number(str[1]) + Number(str[2]);
 let right = Number(str[3]) + Number(str[4]) + Number(str[5]);
 console.log(left === right ? 'суммы равны' : 'суммы не равны');
}
