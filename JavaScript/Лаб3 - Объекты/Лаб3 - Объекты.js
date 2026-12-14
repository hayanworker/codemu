// Введение в объекты: создание и обращение к элементам по ключу
{
 let obj = {a: 1, b: 2, c: 3};
 console.log(obj['a']); // 1
 console.log(obj['c']); // 3
}

// Вывод всего объекта
{
 let obj = {a: 1, b: 2, c: 3};
 console.log(obj); // {a: 1, b: 2, c: 3}
}

// Строковые ключи объектов
{
 let obj = {'a': 1, 'b': 2, 'c': 3};
 console.log(obj['b']); // 2
 let user = {'first name': 'Иван', 'last-name': 'Петров'};
 console.log(user['first name']); // 'Иван'
}

// Свойства объектов: обращение через точку
{
 let obj = {a: 1, b: 2, c: 3};
 console.log(obj.a); // 1
 console.log(obj.b + obj.c); // 5
}

// Ограничения на ключи объектов: числа превращаются в строки
{
 let obj = {1: 'a', 2: 'b', 3: 'c'};
 console.log(obj[1]); // 'a'
 console.log(obj['2']); // 'b'
 console.log(Object.keys(obj)); // ['1', '2', '3']
}

// Изменение элементов
{
 let obj = {a: 1, b: 2, c: 3};
 obj['a'] = 'x';
 obj.b = obj.b + 10;
 console.log(obj); // {a: 'x', b: 12, c: 3}
}

// Добавление элементов
{
 let obj = {a: 1};
 obj['b'] = 2;
 obj.c = 3;
 console.log(obj); // {a: 1, b: 2, c: 3}
 let empty = {};
 empty.name = 'Иван';
 console.log(empty); // {name: 'Иван'}
}

// Неупорядоченность объектов: порядок ключей не важен для доступа
{
 let obj = {c: 3, a: 1, b: 2};
 console.log(obj.a); // 1
 console.log(obj['c']); // 3
}

// Массив ключей объекта: Object.keys и Object.values
{
 let obj = {a: 1, b: 2, c: 3};
 console.log(Object.keys(obj)); // ['a', 'b', 'c']
 console.log(Object.values(obj)); // [1, 2, 3]
}

// Длина объекта: длина массива ключей
{
 let obj = {a: 1, b: 2, c: 3};
 console.log(Object.keys(obj).length); // 3
}

// Ключи из переменных: переменная в квадратных скобках
{
 let obj = {a: 1, b: 2, c: 3};
 let key = 'b';
 console.log(obj[key]); // 2
 key = 'c';
 console.log(obj[key]); // 3
 for (let k of Object.keys(obj)) {
  console.log(k + ' = ' + obj[k]); // a = 1, b = 2, c = 3
 }
}

// Ошибка обращения к элементу: ключ в кавычках, переменная без
{
 let obj = {x: 1, y: 2, z: 3};
 let key = 'x';
 console.log(obj['x']); // 1
 console.log(obj[key]); // 1
 console.log(obj['key']); // undefined
}

// Ошибка обращения к свойству: через точку переменную не использовать
{
 let obj = {a: 1, b: 2, c: 3};
 let key = 'a';
 console.log(obj.key); // undefined
 console.log(obj[key]); // 1
}

// Вычисляемые свойства: ключ задается выражением в скобках
{
 let key = 'color';
 let obj = {[key]: 'red', ['size' + 1]: 10};
 console.log(obj); // {color: 'red', size1: 10}
}

// Оператор in: проверка наличия ключа
{
 let obj = {a: 1, b: undefined};
 console.log('a' in obj); // true
 console.log('b' in obj); // true
 console.log('c' in obj); // false
 console.log(obj.b === undefined); // true
}

// Оператор delete: удаление элемента
{
 let obj = {a: 1, b: 2, c: 3};
 delete obj.a;
 delete obj['b'];
 console.log(obj); // {c: 3}
 console.log('a' in obj); // false
}

// Типизация объектов: typeof
{
 let obj = {x: 1, y: 2, z: 3};
 console.log(typeof {}); // 'object'
 console.log(typeof obj); // 'object'
 console.log(typeof obj['x']); // 'number'
}

// Массивы как объекты: typeof массива тоже object
{
 let arr = ['a', 'b', 'c'];
 console.log(typeof arr); // 'object'
 arr.test = 'новое свойство';
 console.log(arr.test); // 'новое свойство'
 console.log(arr[0]); // 'a'
}

// Отличаем массивы от объектов: Array.isArray
{
 console.log(Array.isArray([1, 2, 3])); // true
 console.log(Array.isArray({x: 1, y: 2})); // false
 console.log(typeof [] === typeof {}); // true
}

// Объекты и примитивы: примитивы копируются, объекты сравниваются по ссылке
{
 let a = 1;
 let b = a;
 b = 2;
 console.log(a, b); // 1 2
 console.log({} === {}); // false
 console.log({a: 1} == {a: 1}); // false
 let obj1 = {a: 1};
 let obj2 = obj1;
 console.log(obj1 === obj2); // true
}

// Передача объектов по ссылке
{
 let obj1 = {a: 1, b: 2};
 let obj2 = obj1;
 obj2.a = 'x';
 console.log(obj1); // {a: 'x', b: 2}
 let copy = {...obj1};
 copy.b = 'y';
 console.log(obj1.b, copy.b); // 2 'y'
 let change = function(o) {
  o.b = 100;
 };
 change(obj1);
 console.log(obj1.b); // 100
}

// Константы: const запрещает переприсваивание, но не изменение содержимого
{
 const PI = 3.14;
 const obj = {a: 1};
 obj.a = 2;
 obj.b = 3;
 console.log(PI, obj); // 3.14 {a: 2, b: 3}
 try {
  obj = {};
 } catch (e) {
  console.log(e.message); // Assignment to constant variable.
 }
}

// Подход программирования через константы: const вместо let
{
 const a = 1;
 const b = 2;
 const c = a + b;
 console.log(c); // 3
 const arr = [1, 2];
 arr.push(3);
 console.log(arr); // [1, 2, 3]
}

// Практика на поиск ошибок: исправленные варианты
{
 let obj = {x: 1, y: 2, z: 3};
 let key = 'x';
 console.log(obj[key]); // 1
 console.log(obj['y']); // 2
 console.log(obj.z); // 3
 console.log(Object.keys(obj).length); // 3
}
