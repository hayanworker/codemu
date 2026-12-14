// Строгий режим
'use strict';

// Первая программа, вывод в консоль
{
 console.log('Hello, world!');
 console.log(1 + 2);
}

// Комментарии
{
 // Однострочный комментарий
 console.log('комментарии не выполняются');
}

// Переменные: объявление и использование
{
 let a = 1;
 let b = a + 2;
 console.log(a, b); // 1 3
}

// Объявление нескольких переменных
{
 let a = 1, b = 2, c = 3;
 console.log(a + b + c); // 6
}

// Изменение значения переменной
{
 let a = 1;
 a = 2;
 a = a + 5;
 console.log(a); // 7
}

// Константы
{
 const PI = 3.14;
 console.log(PI); // 3.14
 try {
  PI = 3;
 } catch (e) {
  console.log(e.name); // 'TypeError'
 }
}

// Математические операции и приоритет
{
 console.log(2 + 3 * 4); // 14
 console.log((2 + 3) * 4); // 20
 console.log(8 / 2 * 4); // 16
 let x = 5, y = 3;
 console.log(x - y, x * y, x / y);
}

// Дроби, отрицательные числа и плюс перед числом
{
 console.log(0.5 + 1.25); // 1.75
 let a = 5;
 let b = -a;
 let c = +1;
 console.log(b, c, +'3' + 1); // -5 1 4
}

// Остаток от деления
{
 console.log(10 % 3); // 1
 console.log(8 % 2); // 0 (число чётное)
}

// Возведение в степень
{
 console.log(2 ** 3); // 8
 console.log(2 ** 3 ** 2); // 512
 console.log((2 ** 3) ** 2); // 64
}

// Строки и сложение строк
{
 let str1 = 'abc';
 let str2 = "def";
 console.log(str1 + str2); // 'abcdef'
 console.log('a' + 1, '1' + '2'); // 'a1' '12'
}

// Длина строки
{
 let str = 'abcde';
 console.log(str.length); // 5
}

// Шаблонные строки и многострочность
{
 let name = 'Кемал', age = 20;
 console.log(`Меня зовут ${name}, мне ${age + 1}`);
 console.log(`строка 1
строка 2`);
 console.log('строка 1\nстрока 2');
}

// Специальные значения: undefined, null, boolean
{
 let a;
 let b = null;
 console.log(a, b, true, false); // undefined null true false
}

// NaN, Infinity и -Infinity
{
 console.log('abc' * 2); // NaN
 console.log(1 / 0, -1 / 0); // Infinity -Infinity
 console.log(NaN == NaN); // false
}

// Тип данных (typeof)
{
 console.log(typeof 123); // 'number'
 console.log(typeof 'abc'); // 'string'
 console.log(typeof true); // 'boolean'
 console.log(typeof undefined); // 'undefined'
 console.log(typeof null); // 'object'
}

// Ошибки в консоли
{
 try {
  console.log(notDefined);
 } catch (e) {
  console.log(e.name + ': ' + e.message); // ReferenceError
 }
}

// Автоматическое преобразование типов
{
 console.log('3' * '2'); // 6
 console.log('3' - 1); // 2
 console.log('3' + 1); // '31'
 console.log(true + 1); // 2
}

// Преобразование к числу
{
 console.log(Number('123')); // 123
 console.log(Number('')); // 0
 console.log(+'12'); // 12 (короткая запись)
 console.log(Number('abc')); // NaN
 console.log(parseInt('12px')); // 12
 console.log(parseFloat('3.14abc')); // 3.14
 console.log(parseInt('5px') + parseInt('6px')); // 11
 console.log(isNaN(Number('abc'))); // true
}

// Преобразование к строке
{
 console.log(String(123)); // '123'
 console.log(123 + ''); // '123'
 console.log(String(true), String(null)); // 'true' 'null'
}

// Преобразование к логическому типу
{
 console.log(Boolean(1), Boolean('abc')); // true true
 console.log(Boolean(0), Boolean(''), Boolean(null)); // false false false
 console.log(Boolean(NaN), Boolean(undefined)); // false false
 console.log(!!'0'); // true
}

// Символы строки
{
 let str = 'abcde';
 console.log(str[0]); // 'a'
 console.log(str[str.length - 1]); // 'e'
 console.log(str.at(-1)); // 'e'
}

// Неизменяемость строк
{
 let str = 'abc';
 try {
  str[0] = 'x';
 } catch (e) {
  console.log(e.name); // 'TypeError' (в строгом режиме)
 }
 console.log(str); // 'abc'
 str = 'x' + str.slice(1);
 console.log(str); // 'xbc'
}

// Строки с цифрами и цифры числа
{
 let num = 12345;
 let str = String(num);
 console.log(str[0], str[str.length - 1]); // '1' '5'
 console.log(Number(str[0]) + Number(str[1])); // 3
}

// Сокращённые операции
{
 let a = 1;
 a += 2;
 a -= 1;
 a *= 5;
 a /= 2;
 a **= 2;
 a %= 4;
 console.log(a); // 1
}

// Инкремент и декремент
{
 let a = 1;
 a++;
 a++;
 a--;
 console.log(a); // 2
}

// Префиксный и постфиксный тип
{
 let a = 1;
 let b = a++;
 console.log(a, b); // 2 1
 let c = 1;
 let d = ++c;
 console.log(c, d); // 2 2
}

// Неточные вычисления
{
 console.log(0.1 + 0.2); // 0.30000000000000004
 console.log((0.1 + 0.2).toFixed(2)); // '0.30'
 console.log(Math.round((0.1 + 0.2) * 10) / 10); // 0.3
}

// Функция prompt (значение задано вручную): prompt всегда возвращает строку
{
 let num1 = '3', num2 = '4';
 console.log(num1 + num2); // '34'
 console.log(Number(num1) + Number(num2)); // 7
 let side = '5';
 console.log(side * side); // 25 (площадь квадрата)
 let width = '3', height = '4';
 console.log(2 * (Number(width) + Number(height))); // 14 (периметр)
}

// Вывод в документ
{
 let str = 'текст';
 document.write(123, '<br>');
 document.write('<b>' + str + '</b><br>');
 document.write('<i>' + str + '</i><br>');
}

// Практика на операции
{
 console.log(60 * 60); // 3600 секунд в часе
 console.log(60 * 60 * 24); // 86400 секунд в сутках
 console.log(60 * 24); // 1440 минут в сутках
 console.log(1024 * 1024); // 1048576 байт в мегабайте
 console.log(1024 * 1024 * 1024); // 1073741824 байт в гигабайте
}

// Практика на формулы
{
 let a = 3, b = 4;
 console.log(Math.sqrt(a ** 2 + b ** 2)); // 5
 let n = 123;
 console.log(n % 10, Math.floor(n / 10) % 10); // 3 2
}
