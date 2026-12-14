// Основы объекта Event, тип и элемент события
{
 let btn = document.querySelector('#btn');
 btn.addEventListener('click', function(event) {
  console.log(event.type); // 'click'
  console.log(event.target.id); // 'btn'
 });
}

// Координаты события
{
 let area = document.querySelector('#area');
 area.addEventListener('mousemove', function(event) {
  console.log(event.clientX, event.clientY);
  console.log(event.pageX, event.pageY);
 });
}

// Получение нажатых клавиш и клавиши-модификаторы
{
 let inp = document.querySelector('#inp');
 inp.addEventListener('keydown', function(event) {
  console.log(event.key, event.code, event.keyCode);
  console.log(event.ctrlKey, event.shiftKey, event.altKey);
  if (event.ctrlKey && event.key === 'a') {
   console.log('нажато Ctrl+A');
  }
 });
}

// Отмена действия по умолчанию
{
 let link = document.querySelector('#link');
 link.addEventListener('click', function(event) {
  event.preventDefault();
  console.log('переход по ссылке отменен');
 });
}

// Всплытие событий и целевой элемент
{
 let outer = document.querySelector('#outer');
 let inner = document.querySelector('#inner');
 outer.addEventListener('click', function(event) {
  console.log('outer, target:', event.target.id);
  console.log('outer, currentTarget:', event.currentTarget.id);
 });
 inner.addEventListener('click', function() {
  console.log('inner');
 });
}

// Прекращение всплытия, несколько обработчиков
{
 let stop = document.querySelector('#stop');
 stop.addEventListener('click', function(event) {
  event.stopPropagation();
  console.log('первый обработчик, всплытие остановлено');
 });
 stop.addEventListener('click', function(event) {
  event.stopImmediatePropagation();
  console.log('второй обработчик, остальные не сработают');
 });
 stop.addEventListener('click', function() {
  console.log('третий обработчик не выполнится');
 });
}

// Погружение событий
{
 let outer = document.querySelector('#outer');
 outer.addEventListener('click', function() {
  console.log('outer на погружении');
 }, true);
}

// Делегирование событий и обработчики на новые элементы
{
 let list = document.querySelector('#list');
 let add = document.querySelector('#add');
 list.addEventListener('click', function(event) {
  if (event.target.tagName === 'LI') {
   event.target.textContent += '!';
   console.log('клик по li:', event.target.textContent);
  }
 });
 add.addEventListener('click', function() {
  let li = document.createElement('li');
  li.textContent = 'item ' + (list.children.length + 1);
  list.appendChild(li);
 });
}

// Основы работы с контекстом
{
 let ctx = document.querySelector('#ctx');
 ctx.addEventListener('click', function() {
  console.log(this.dataset.name); // 'кнопка'
  console.log(this === ctx); // true
 });
}

// Контекст непривязанной функции
{
 function func() {
  return this;
 }
 console.log(func() === window); // true
}

// Потеря контекста
{
 let user = {
  name: 'Иван',
  show() {
   console.log(this.name);
  }
 };
 user.show(); // 'Иван'
 let lost = user.show;
 lost(); // '' (this это window)
}

// Решение через переменную, параметр и стрелочную функцию
{
 let obj = {
  name: 'Иван',
  go(elem) {
   let self = this;
   elem.addEventListener('click', function() {
    console.log(self.name); // 'Иван'
   });
   elem.addEventListener('click', function(event) {
    console.log(this.name, event.target.id); // 'Иван', 'ctx'
   }.bind(this));
   elem.addEventListener('click', event => {
    console.log(this.name, event.currentTarget.id);
   });
  }
 };
 obj.go(document.querySelector('#ctx'));
}

// Методы call, apply и bind
{
 function show(a, b) {
  console.log(this.name, a + b);
 }
 let user = {name: 'Иван'};
 show.call(user, 1, 2); // 'Иван', 3
 show.apply(user, [3, 4]); // 'Иван', 7
 let bound = show.bind(user, 5);
 bound(6); // 'Иван', 11
}

// Запуск и остановка таймера, setTimeout
{
 let timer = setTimeout(function() {
  console.log('сработал setTimeout');
 }, 500);
 let cancelled = setTimeout(function() {
  console.log('не выполнится');
 }, 1000);
 clearTimeout(cancelled);
}

// Счетчик на таймере, setInterval
{
 let i = 0;
 let timer = setInterval(function() {
  i++;
  console.log('тик', i);
  if (i === 3) {
   clearInterval(timer);
  }
 }, 300);
}

// Кнопки для запуска и остановки таймера, работа с DOM
{
 let count = document.querySelector('#count');
 let start = document.querySelector('#start');
 let end = document.querySelector('#end');
 let timer = null;
 start.addEventListener('click', function() {
  if (timer === null) {
   timer = setInterval(function() {
    count.textContent = +count.textContent + 1;
   }, 1000);
  }
 });
 end.addEventListener('click', function() {
  clearInterval(timer);
  timer = null;
  console.log('счетчик остановлен:', count.textContent);
 });
}

// Таймеры и потеря контекста
{
 let user = {
  name: 'Иван',
  show() {
   console.log(this.name);
  }
 };
 setTimeout(user.show, 100); // '' (контекст потерян)
 setTimeout(user.show.bind(user), 200); // 'Иван'
 setTimeout(() => user.show(), 300); // 'Иван'
}

// Практика: задержка перед выполнением и таймер через задержку
{
 let delay = document.querySelector('#delay');
 let text = document.querySelector('#text');
 delay.addEventListener('click', function() {
  setTimeout(function() {
   text.textContent = 'Текст изменен через 1 секунду';
   console.log(text.textContent);
  }, 1000);
 });
 let i = 0;
 setTimeout(function tick() {
  i++;
  console.log('рекурсивный setTimeout', i);
  if (i < 3) {
   setTimeout(tick, 200);
  }
 }, 200);
}
