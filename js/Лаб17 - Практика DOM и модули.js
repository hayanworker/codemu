// Создание и вставка элементов, события при вставке
{
 let list = document.querySelector('#list');
 let add = document.querySelector('#add');
 add.addEventListener('click', function() {
  let li = document.createElement('li');
  li.textContent = 'item';
  li.addEventListener('click', function() {
   console.log('клик по ' + this.textContent);
  });
  list.appendChild(li);
 });
 add.click();
 add.click();
 console.log(list.children.length); // 2
}

// Создание элементов в цикле и обработчики в цикле
{
 let ul = document.querySelector('#loop');
 let arr = ['a', 'b', 'c'];
 for (let elem of arr) {
  let li = document.createElement('li');
  li.textContent = elem;
  li.addEventListener('click', function() {
   this.textContent = this.textContent + '!';
  });
  ul.appendChild(li);
 }
 ul.children[0].click();
 console.log(ul.textContent); // 'a!bc'
}

// Удаление элементов
{
 let gone = document.querySelector('#gone');
 gone.remove();
 console.log(document.querySelector('#gone')); // null
}

// Вставка с краю, вставка перед и смежная вставка
{
 let edge = document.querySelector('#edge');
 let mid = edge.querySelector('#mid');
 let p = document.createElement('p');
 p.textContent = 'начало';
 edge.prepend(p);
 let p2 = document.createElement('p');
 p2.textContent = 'конец';
 edge.append(p2);
 let p3 = document.createElement('p');
 p3.textContent = 'перед серединой';
 mid.before(p3);
 let p4 = document.createElement('p');
 p4.textContent = 'после середины';
 mid.after(p4);
 mid.insertAdjacentElement('afterbegin', document.createElement('b'));
 mid.insertAdjacentHTML('beforeend', ' <i>html</i>');
 console.log(edge.children.length); // 5
 console.log(mid.innerHTML); // '<b></b>середина <i>html</i>'
}

// Клонирование элементов
{
 let parent = document.querySelector('#parent');
 let elem = parent.querySelector('.elem');
 let clone = elem.cloneNode(true);
 parent.appendChild(clone);
 console.log(parent.children.length); // 2
 console.log(elem.cloneNode(false).children.length); // 0
}

// Проверка элементов: matches и contains
{
 let elem1 = document.querySelector('#elem1');
 let elem2 = document.querySelector('#elem2');
 console.log(elem2.matches('.www')); // true
 console.log(elem2.matches('div')); // false
 console.log(elem1.contains(elem2)); // true
 console.log(elem2.contains(elem1)); // false
}

// Создание таблиц из массива и массива объектов
{
 function createTable(arr) {
  let table = document.createElement('table');
  for (let row of arr) {
   let tr = document.createElement('tr');
   for (let cell of row) {
    let td = document.createElement('td');
    td.textContent = cell;
    tr.appendChild(td);
   }
   table.appendChild(tr);
  }
  return table;
 }
 let box = document.querySelector('#tables');
 box.appendChild(createTable([[1, 2, 3], [4, 5, 6]]));
 let users = [{name: 'Иван', age: 20}, {name: 'Ольга', age: 25}];
 let rows = users.map(user => [user.name, user.age]);
 box.appendChild(createTable(rows));
 console.log(box.querySelectorAll('tr').length); // 4
}

// Добавление рядов и колонок, изменение ячеек таблицы
{
 let table = document.querySelector('#tables table');
 document.querySelector('#addRow').addEventListener('click', function() {
  let tr = document.createElement('tr');
  for (let i = 0; i < table.rows[0].cells.length; i++) {
   tr.appendChild(document.createElement('td')).textContent = 0;
  }
  table.appendChild(tr);
 });
 document.querySelector('#addCol').addEventListener('click', function() {
  for (let tr of table.rows) {
   tr.appendChild(document.createElement('td')).textContent = 0;
  }
 });
 for (let td of table.querySelectorAll('td')) {
  td.addEventListener('click', function() {
   this.textContent = this.textContent ** 2;
  });
 }
 document.querySelector('#addRow').click();
 document.querySelector('#addCol').click();
 table.rows[0].cells[1].click();
 console.log(table.rows.length, table.rows[0].cells.length); // 3 4
 console.log(table.rows[0].cells[1].textContent); // '4'
}

// Ссылки на удаление и редактирование элементов
{
 let ul = document.querySelector('#tasks');
 for (let text of ['дело 1', 'дело 2', 'дело 3']) {
  let li = document.createElement('li');
  let span = document.createElement('span');
  span.textContent = text;
  span.addEventListener('dblclick', function() {
   let input = document.createElement('input');
   input.value = span.textContent;
   span.style.display = 'none';
   li.prepend(input);
   input.addEventListener('blur', function() {
    span.textContent = input.value;
    span.style.display = '';
    input.remove();
   });
   input.focus();
  });
  let a = document.createElement('a');
  a.href = '#';
  a.textContent = ' удалить';
  a.addEventListener('click', function(event) {
   event.preventDefault();
   li.remove();
  });
  li.append(span, a);
  ul.appendChild(li);
 }
 ul.querySelector('span').dispatchEvent(new Event('dblclick'));
 ul.querySelector('input').value = 'новое';
 ul.querySelector('input').blur();
 console.log(ul.querySelector('span').textContent); // 'новое'
 ul.querySelectorAll('a')[2].click();
 console.log(ul.children.length); // 2
}

// Стилизация элементов, кнопка скрытия и показа
{
 let box = document.querySelector('#box');
 box.style.backgroundColor = 'yellow';
 box.style.padding = '10px';
 let toggle = document.querySelector('#toggle');
 toggle.addEventListener('click', function() {
  box.style.display = box.style.display === 'none' ? 'block' : 'none';
 });
 toggle.click();
 console.log(box.style.display); // 'none'
 toggle.click();
 console.log(box.style.display); // 'block'
}

// Активация элементов и чередование стилей
{
 let items = document.querySelectorAll('#menu li');
 for (let item of items) {
  item.addEventListener('click', function() {
   for (let elem of items) {
    elem.classList.remove('active');
   }
   this.classList.add('active');
  });
 }
 items[0].click();
 items[2].click();
 console.log(document.querySelectorAll('#menu .active').length); // 1
 for (let i = 0; i < items.length; i++) {
  items[i].style.color = i % 2 === 0 ? 'red' : 'blue';
 }
 console.log(items[1].style.color); // 'blue'
}

// Функции для работы с DOM: элемент, группа, коллбэк и номер
{
 function setText(elem, text) {
  elem.textContent = text;
 }
 function each(elems, callback) {
  for (let i = 0; i < elems.length; i++) {
   callback(elems[i], i);
  }
 }
 let elems = document.querySelectorAll('.fn');
 setText(elems[0], 'ОДИН');
 each(elems, function(elem, num) {
  elem.textContent = elem.textContent + ' (' + num + ')';
 });
 console.log(elems[0].textContent); // 'ОДИН (0)'
 console.log(elems[2].textContent); // 'три (2)'
}

// Конфликты переменных и модули через замыкания
{
 let str = 'внешняя переменная';
 ;(function() {
  let str = 'переменная модуля';
  console.log(str); // 'переменная модуля'
 })();
 console.log(str); // 'внешняя переменная'
}

// Практическое применение модулей и передача параметров
{
 ;(function(selector, power) {
  let elem = document.querySelector(selector);
  function func(num) {
   return num ** power;
  }
  elem.addEventListener('click', function() {
   this.textContent = func(elem.textContent);
  });
 })('#div1', 2);
 ;(function(selector, power) {
  let elem = document.querySelector(selector);
  elem.addEventListener('click', function() {
   this.textContent = elem.textContent ** power;
  });
 })('#div2', 3);
 document.querySelector('#div1').click();
 document.querySelector('#div2').click();
 console.log(document.querySelector('#div1').textContent); // '100'
 console.log(document.querySelector('#div2').textContent); // '1000'
}

// Настройки модуля и параметры по умолчанию
{
 ;(function(options) {
  let settings = Object.assign({step: 1, start: 0}, options);
  console.log(settings.step, settings.start); // 5 0
 })({step: 5});
}

// Экспорт переменных, функций и объекта из модуля
{
 ;(function() {
  let count = 0;
  let elem = document.querySelector('#counter');
  function inc() {
   count++;
   elem.textContent = count;
  }
  function reset() {
   count = 0;
   elem.textContent = count;
  }
  document.querySelector('#inc').addEventListener('click', inc);
  window.counter = {inc, reset};
 })();
 window.counter.inc();
 window.counter.inc();
 console.log(document.querySelector('#counter').textContent); // '2'
 window.counter.reset();
 console.log(document.querySelector('#counter').textContent); // '0'
}
