// Многомерные массивы: доступ к элементам двумя парами скобок
{
 let arr = [
  ['a', 'b', 'c'],
  ['d', 'e', 'f'],
  ['g', 'h', 'i'],
 ];
 console.log(arr[0][1]); // 'b'
 console.log(arr[1][2]); // 'f'
 let nums = [[1, 2], [3, 4], [5, 6]];
 console.log(nums[0][0] + nums[0][1] + nums[1][0] + nums[1][1]
  + nums[2][0] + nums[2][1]); // 21
}

// Трехмерный массив: три пары скобок
{
 let arr = [
  [
   ['a', 'b'],
   ['c', 'd'],
  ],
  [
   ['e', 'f'],
   ['g', 'h'],
  ],
  [
   ['i', 'j'],
   ['k', 'l'],
  ],
 ];
 console.log(arr[0][0][0]); // 'a'
 console.log(arr[2][1][0]); // 'k'
}

// Произвольные массивы: рядом с элементами лежат вложенные массивы
{
 let arr = [[1, 2, 3, [4, 5, [6, 7]]], [8, [9, 10]]];
 console.log(arr[0][0] + arr[0][1] + arr[0][2] + arr[0][3][0]
  + arr[0][3][1] + arr[0][3][2][0] + arr[0][3][2][1]
  + arr[1][0] + arr[1][1][0] + arr[1][1][1]); // 55
}

// Перебор многомерных массивов: вложенные for-of
{
 let arr = [[1, 2, 3, 4, 5], [6, 7, 8], [9, 10]];
 let sum = 0;
 for (let subArr of arr) {
  for (let elem of subArr) {
   sum += elem;
  }
 }
 console.log(sum); // 55
 let arr3 = [[[1, 2], [3, 4]], [[5, 6], [7, 8]]];
 let sum3 = 0;
 for (let sub of arr3) {
  for (let subSub of sub) {
   for (let elem of subSub) {
    sum3 += elem;
   }
  }
 }
 console.log(sum3); // 36
}

// Перебор через обычный for
{
 let arr = [[1, 2, 3, 4, 5], [6, 7, 8], [9, 10]];
 let sum = 0;
 for (let i = 0; i < arr.length; i++) {
  for (let j = 0; j < arr[i].length; j++) {
   sum += arr[i][j];
  }
 }
 console.log(sum); // 55
}

// Заполнение многомерных массивов вложенными циклами
{
 let arr = [];
 for (let i = 0; i < 3; i++) {
  arr[i] = []; // создаем подмассив
  for (let j = 0; j < 3; j++) {
   arr[i].push(j + 1); // заполняем подмассив числами
  }
 }
 console.log(arr); // [[1, 2, 3], [1, 2, 3], [1, 2, 3]]
 let arr3 = [];
 for (let i = 0; i < 3; i++) {
  arr3[i] = [];
  for (let j = 0; j < 2; j++) {
   arr3[i][j] = [];
   for (let k = 1; k <= 5; k++) {
    arr3[i][j].push(k);
   }
  }
 }
 console.log(arr3); // 3 x 2 x 5
}

// Проблемы при заполнении: подмассив нужно создать до push
{
 let arr = [];
 try {
  for (let i = 0; i < 3; i++) {
   arr[i].push(1); // arr[i] еще undefined
  }
 } catch (e) {
  console.log('Ошибка: ' + e.message);
 }
 arr = [];
 for (let i = 0; i < 3; i++) {
  arr[i] = []; // исправление: создаем подмассив
  for (let j = 1; j <= 5; j++) {
   arr[i].push(j);
  }
 }
 console.log(arr); // [[1, 2, 3, 4, 5], ...]
}

// Заполнение многомерных массивов по порядку: счетчик
{
 let arr = [];
 let k = 1; // счетчик
 for (let i = 0; i < 3; i++) {
  arr[i] = [];
  for (let j = 0; j < 3; j++) {
   arr[i].push(k); // записываем счетчик
   k++; // увеличиваем счетчик
  }
 }
 console.log(arr); // [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
 let arr2 = [];
 for (let i = 0, k = 1; i < 3; i++) {
  arr2[i] = [];
  for (let j = 0; j < 3; j++) {
   arr2[i].push(k++); // k++ сначала записывает, потом увеличивает
  }
 }
 console.log(arr2); // [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
}

// Многомерные объекты: доступ через [] и через точку
{
 let obj = {
  a: {
   key1: 'a1',
   key2: 'a2',
   key3: 'a3',
  },
  b: {
   key1: 'b1',
   key2: 'b2',
   key3: 'b3',
  },
 };
 console.log(obj['a']['key1']); // 'a1'
 console.log(obj.a.key1); // 'a1'
 console.log(obj['a'].key1); // 'a1'
 console.log(obj.a['key1']); // 'a1'
}

// Перебор многомерных объектов: вложенные for-in
{
 let obj = {
  1: {1: 11, 2: 12, 3: 13},
  2: {1: 21, 2: 22, 3: 23},
  3: {1: 24, 2: 25, 3: 26},
 };
 let sum = 0;
 for (let key in obj) {
  let subObj = obj[key];
  for (let subKey in subObj) {
   sum += subObj[subKey];
  }
 }
 console.log(sum); // 177
}

// Многомерные структуры: объект с массивами
{
 let users = {
  'boys': ['boy1', 'boy2', 'boy3'],
  'girls': ['girl1', 'girl2', 'girl3'],
 };
 console.log(users['boys'][1]); // 'boy2'
}

// Перебор многомерных структур: for-in по объекту и for-of по массивам
{
 let students = {
  'group1': ['student11', 'student12', 'student13'],
  'group2': ['student21', 'student22', 'student23'],
  'group3': ['student31', 'student32'],
 };
 for (let group in students) {
  for (let name of students[group]) {
   console.log(name);
  }
 }
}

// Массив объектов: один цикл по массиву, внутри обращение по ключам
{
 let users = [
  {name: 'name1', surn: 'surn1'},
  {name: 'name2', surn: 'surn2'},
  {name: 'name3', surn: 'surn3'},
 ];
 for (let user of users) {
  console.log(user.name + ' ' + user.surn);
 }
 let employees = [
  {name: 'name1', salary: 300, age: 28},
  {name: 'name2', salary: 400, age: 29},
  {name: 'name3', salary: 500, age: 30},
  {name: 'name4', salary: 600, age: 31},
 ];
 let sum = 0;
 for (let employee of employees) {
  if (employee.age >= 30) {
   sum += employee.salary;
  }
 }
 console.log(sum); // 1100
}

// Ключи из переменных в многомерных структурах
{
 let obj = {
  'sub1': ['11', '12', '13'],
  'sub2': ['21', '22', '23'],
 };
 let key1 = 'sub2';
 let key2 = 1;
 console.log(obj[key1][key2]); // '22'
 let wrong = {key1: {key2: '12'}, key2: {key4: '24'}};
 let k1 = 'key2';
 let k2 = 'key4';
 console.log(wrong.k1); // undefined: точка ищет ключ с именем k1
 console.log(wrong[k1][k2]); // '24'
}

// Добавление элементов в многомерные массивы
{
 let users = [
  {name: 'name1', surn: 'surn1'},
  {name: 'name2', surn: 'surn2'},
 ];
 users.push({
  name: 'name3',
  surn: 'surn3',
 });
 console.log(users.length); // 3
}

// Добавление элементов в многомерные объекты
{
 let students = {
  'group1': ['student11', 'student12', 'student13'],
  'group2': ['student21', 'student22', 'student23'],
 };
 students.group1.push('student14');
 students.group4 = []; // сначала объявляем группу массивом
 students.group4.push('student41');
 console.log(students);
}
