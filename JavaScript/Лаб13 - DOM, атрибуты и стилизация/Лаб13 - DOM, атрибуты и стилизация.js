// Получение DOM элементов: свойства id и textContent
{
 let elem = document.getElementById('elem');
 console.log(elem.id); // 'elem'
 console.log(elem.textContent); // 'text'
}

// Сложные селекторы: querySelector находит первый подходящий элемент
{
 let inner = document.querySelector('#parent .inner');
 console.log(inner.textContent); // 'Вложенный абзац'
}

// Привязывание обработчиков: именованный обработчик на кнопке
{
 let btn = document.getElementById('btn');
 function func() {
  console.log('клик по кнопке');
 }
 btn.addEventListener('click', func);
 btn.click(); // 'клик по кнопке'
}

// Обработчики одного и разных событий: несколько на одном элементе
{
 let btn = document.getElementById('btn');
 btn.addEventListener('click', function() {
  console.log('второй обработчик click');
 });
 btn.addEventListener('mouseover', function() {
  console.log('мышь над кнопкой');
 });
 btn.click(); // 'клик по кнопке', 'второй обработчик click'
}

// Текст элемента: свойство textContent
{
 let elem = document.getElementById('elem');
 elem.textContent = 'new text';
 console.log(elem.textContent); // 'new text'
}

// HTML код элемента: свойство innerHTML
{
 let elem = document.getElementById('elem');
 elem.innerHTML = '<b>bold</b> text';
 console.log(elem.innerHTML); // '<b>bold</b> text'
}

// Атрибуты тегов как свойства: href, title
{
 let link = document.getElementById('link');
 link.title = 'Новая подсказка';
 console.log(link.title); // 'Новая подсказка'
}

// Работа с текстовыми полями: свойство value и фокус
{
 let input = document.getElementById('input');
 let show = document.getElementById('show');
 show.addEventListener('click', function() {
  console.log(input.value); // 'привет'
 });
 show.click();
 document.getElementById('focusBtn').addEventListener('click', function() {
  input.focus();
 });
 document.getElementById('focusBtn').click();
 console.log(document.activeElement === input); // true
}

// Атрибуты-исключения: checked как свойство, class как className
{
 let check = document.getElementById('check');
 console.log(check.checked); // true
 check.checked = false;
 console.log(check.checked); // false
 let box = document.getElementById('box');
 console.log(box.className); // 'first second'
}

// Цепочки методов и свойств
{
 let text = document.getElementById('elem').textContent.toUpperCase();
 console.log(text); // 'BOLD TEXT'
}

// Объект this: ссылка на элемент, на котором сработало событие
{
 let btn = document.getElementById('btn');
 btn.addEventListener('click', function() {
  console.log(this.id); // 'btn'
 });
 btn.click();
}

// Получение группы элементов: querySelectorAll и цикл
{
 let elems = document.querySelectorAll('.www');
 for (let elem of elems) {
  elem.textContent = elem.textContent + '!';
  console.log(elem.textContent); // 'Абзац 1!', 'Абзац 2!'
 }
}

// Именованные обработчики в цикле: один обработчик на всех
{
 let btns = document.querySelectorAll('.grp');
 function handler() {
  console.log('нажата: ' + this.textContent);
 }
 for (let btn of btns) {
  btn.addEventListener('click', handler);
 }
 btns[1].click(); // 'нажата: Кнопка 2'
}

// Анонимные обработчики в цикле: свои данные у каждой кнопки
{
 let items = document.querySelectorAll('#list li');
 for (let i = 0; i < items.length; i++) {
  items[i].addEventListener('click', function() {
   console.log('номер: ' + i);
  });
 }
 items[2].click(); // 'номер: 2'
}

// Отвязывание обработчиков событий: removeEventListener
{
 let btns = document.querySelectorAll('.grp');
 function handler() {
  console.log('нажата: ' + this.textContent);
  this.removeEventListener('click', handler);
 }
 for (let btn of btns) {
  btn.addEventListener('click', handler);
 }
 btns[0].click(); // 'нажата: Кнопка 1' (дважды: два обработчика)
 btns[0].click(); // 'нажата: Кнопка 1' (один обработчик остался)
}

// Методы атрибутов: getAttribute, setAttribute, removeAttribute, hasAttribute
{
 let link = document.getElementById('link');
 console.log(link.getAttribute('href')); // '#'
 link.setAttribute('href', 'https://code.mu');
 console.log(link.getAttribute('href')); // 'https://code.mu'
 console.log(link.hasAttribute('title')); // true
 link.removeAttribute('title');
 console.log(link.hasAttribute('title')); // false
}

// Пользовательские атрибуты: data-атрибуты и dataset
{
 let link = document.getElementById('link');
 console.log(link.getAttribute('data-user-name')); // 'Иван'
 console.log(link.dataset.userName); // 'Иван'
 link.dataset.userName = 'Пётр';
 console.log(link.getAttribute('data-user-name')); // 'Пётр'
}

// CSS классы: classList, add, remove, contains, toggle
{
 let box = document.getElementById('box');
 console.log(box.classList.length); // 2
 box.classList.add('third');
 box.classList.remove('first');
 console.log(box.className); // 'second third'
 console.log(box.classList.contains('second')); // true
 document.getElementById('toggle').addEventListener('click', function() {
  box.classList.toggle('active');
  console.log(box.className);
 });
 document.getElementById('toggle').click(); // 'second third active'
 document.getElementById('toggle').click(); // 'second third'
}

// Стилизация через атрибут style, в том числе свойства с дефисом
{
 let box = document.getElementById('box');
 box.style.color = 'red';
 box.style.backgroundColor = 'yellow';
 box.style['border-bottom'] = '2px solid black';
 console.log(box.style.color); // 'red'
 console.log(box.style.backgroundColor); // 'yellow'
}

// Исключение при стилизации: float пишется как cssFloat
{
 let box = document.getElementById('box');
 box.style.cssFloat = 'left';
 console.log(box.style.cssFloat); // 'left'
}

// Стилизация через CSS классы: сам класс вешаем, стили лежат в CSS
{
 let box = document.getElementById('box');
 box.classList.add('big');
 console.log(box.className); // 'second third big'
}
