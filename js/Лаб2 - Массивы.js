// Введение в массивы
{
 let empty = [];
 let letters = ['a', 'b', 'c'];
 let nums = [1, 2, 3];
 let mixed = [1, 2, 'a', 'b', null, true, false];
 console.log(empty); // []
 console.log(letters); // ['a', 'b', 'c']
 console.log(nums); // [1, 2, 3]
 console.log(mixed); // [1, 2, 'a', 'b', null, true, false]
}

// Получение элементов
{
 let arr = ['a', 'b', 'c'];
 console.log(arr[0]); // 'a'
 console.log(arr[1]); // 'b'
 console.log(arr[2]); // 'c'

 let nums = [1, 2, 3];
 console.log(nums[0] + nums[1] + nums[2]); // 6

 let chars = ['a', 'b', 'c', 'd'];
 console.log(chars[0] + '+' + chars[1] + '+' + chars[2] + '+' + chars[3]);
 // 'a+b+c+d'
}

// Длина массива
{
 let arr = ['a', 'b', 'c'];
 console.log(arr.length); // 3
 console.log(arr[arr.length - 1]); // 'c'
}

// Изменение элементов
{
 let arr = ['a', 'b', 'c'];
 arr[0] = '!';
 console.log(arr); // ['!', 'b', 'c']
}

// Перезапись элементов массива
{
 let arr = ['a', 'b', 'c'];
 arr[0] = arr[0] + '!';
 arr[1] = arr[1] + '!';
 arr[2] = arr[2] + '!';
 console.log(arr); // ['a!', 'b!', 'c!']

 let arr2 = ['a', 'b', 'c'];
 arr2[0] += '!';
 arr2[1] += '!';
 arr2[2] += '!';
 console.log(arr2); // ['a!', 'b!', 'c!']

 let nums = [1, 2, 3];
 nums[0] += 3;
 nums[1] += 3;
 nums[2] += 3;
 console.log(nums); // [4, 5, 6]
}

// Инкремент и декремент элементов массива
{
 let arr = [1, 2, 3, 4];
 arr[0]++;
 ++arr[1];
 arr[2]--;
 --arr[3];
 console.log(arr); // [2, 3, 2, 3]
}

// Добавление элементов по ключам
{
 let arr = [];
 arr[0] = 'a';
 arr[1] = 'b';
 arr[2] = 'c';
 console.log(arr); // ['a', 'b', 'c']

 let full = ['a', 'b', 'c'];
 full[3] = 'd';
 console.log(full); // ['a', 'b', 'c', 'd']
}

// Разреженные массивы
{
 let arr = ['a', 'b', 'c'];
 arr[4] = '!';
 console.log(arr); // ['a', 'b', 'c', пустой элемент, '!']
 console.log(arr[3]); // undefined
 console.log(arr.length); // 5

 let sparse = [];
 sparse[3] = 'a';
 sparse[8] = 'b';
 console.log(sparse.length); // 9
}

// Добавление элементов через push
{
 let arr = [];
 arr.push('a');
 arr.push('b');
 arr.push('c');
 console.log(arr); // ['a', 'b', 'c']

 let nums = [1, 2, 3];
 nums.push(4);
 nums.push(5);
 console.log(nums); // [1, 2, 3, 4, 5]
}

// Ключи массивов из переменных
{
 let arr = ['a', 'b', 'c'];
 let key = 0;
 console.log(arr[key]); // 'a'
 key = 2;
 console.log(arr[key]); // 'c'

 let nums = [1, 2, 3, 4, 5];
 let key1 = 1;
 let key2 = 2;
 console.log(nums[key1] + nums[key2]); // 5
}

// Оператор delete в массивах
{
 let arr = ['a', 'b', 'c'];
 delete arr[1];
 console.log(arr); // ['a', пустой элемент, 'c']
 console.log(arr.length); // 3

 let five = ['a', 'b', 'c', 'd', 'e'];
 delete five[0];
 delete five[4];
 console.log(five.length); // 5, длина не изменилась
}

// Поиск ошибок в коде с массивами
{
 let arr = [1, 2, 3, 4, 5];
 console.log(arr[arr.length - 1]); // 5, а не arr[arr.length]
 console.log(arr[0] + arr[1] + arr[2] + arr[3] + arr[4]); // 15
 console.log(arr.length); // 5, скобки [] и имя length без опечаток
}
