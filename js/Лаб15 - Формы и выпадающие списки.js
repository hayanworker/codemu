// Работа с текстареа: текст читаем через value, а не innerHTML
{
 let area = document.querySelector('#area');
 let out = document.querySelector('#areaOut');
 console.log(area.value); // 'text'
 area.addEventListener('blur', function() {
  out.textContent = area.value;
 });
}

// Блокировка элементов: свойство disabled (true/false)
{
 let lock = document.querySelector('#lock');
 let button = document.querySelector('#lockOff');
 console.log(lock.disabled); // true
 button.addEventListener('click', function() {
  lock.disabled = false;
  console.log(lock.disabled); // false
 });
}

// Чередование атрибутов без значений: смена disabled на противоположное
{
 let lock = document.querySelector('#lock');
 let button = document.querySelector('#lockToggle');
 button.addEventListener('click', function() {
  lock.disabled = !lock.disabled;
  console.log(lock.disabled);
 });
}

// Работа с чекбоксами: свойство checked
{
 let check = document.querySelector('#check');
 let on = document.querySelector('#checkOn');
 let off = document.querySelector('#checkOff');
 let say = document.querySelector('#checkSay');
 let out = document.querySelector('#checkOut');
 console.log(check.checked); // true
 on.addEventListener('click', function() {
  check.checked = true;
 });
 off.addEventListener('click', function() {
  check.checked = false;
 });
 say.addEventListener('click', function() {
  if (check.checked) {
   out.textContent = 'привет';
  } else {
   out.textContent = 'пока';
  }
 });
}

// Работа с радиокнопками: перебираем группу и ищем отмеченную
{
 let radios = document.querySelectorAll('input[type="radio"]');
 let button = document.querySelector('#radioBtn');
 let out = document.querySelector('#radioOut');
 button.addEventListener('click', function() {
  for (let radio of radios) {
   if (radio.checked) {
    console.log(radio.value); // '2' по умолчанию
    out.textContent = radio.value;
   }
  }
 });
}

// Событие change: возникает при изменении поля после потери фокуса
{
 let elem = document.querySelector('#changeInp');
 elem.addEventListener('change', function() {
  console.log(this.value);
  if (this.value.length < 5) {
   this.style.borderColor = 'green';
  } else {
   this.style.borderColor = 'red';
  }
 });
}

// Событие input: возникает при вводе каждого символа
{
 let elem = document.querySelector('#inputInp');
 let out = document.querySelector('#inputOut');
 elem.addEventListener('input', function() {
  let left = 5 - this.value.length;
  if (left >= 0) {
   out.textContent = 'Можно ввести ещё: ' + left;
  } else {
   out.textContent = 'Превышение на: ' + -left;
  }
 });
}

// Методы focus и blur: принудительно ставим и убираем фокус
{
 let first = document.querySelector('#first');
 let second = document.querySelector('#second');
 let button = document.querySelector('#focusBtn');
 button.addEventListener('click', function() {
  first.focus();
 });
 first.addEventListener('input', function() {
  if (this.value.length == 2) {
   second.focus();
  }
 });
 second.addEventListener('input', function() {
  if (this.value.length == 2) {
   this.blur();
  }
 });
}

// Работа с выпадающими списками: value селекта при изменении
{
 let select = document.querySelector('#select');
 console.log(select.value); // 'two'
 select.addEventListener('change', function() {
  console.log(this.value);
 });
}

// Атрибут value в списках: value берется из атрибута, а не из текста
{
 let select = document.querySelector('#select');
 console.log(select.value); // 'two'
 console.log(select[select.selectedIndex].text); // 'два'
}

// Изменение выбранного пункта: пишем в value значение нужного option
{
 let select = document.querySelector('#select');
 let button = document.querySelector('#selBtn');
 button.addEventListener('click', function() {
  select.value = 'one';
  console.log(select.value); // 'one'
 });
}

// Номер выбранного пункта: selectedIndex (с нуля)
{
 let select = document.querySelector('#select');
 console.log(select.selectedIndex); // 1
 select.selectedIndex = 2;
 console.log(select.value); // 'three'
 select.selectedIndex = 1;
}

// Получение пунктов списка: селектором option
{
 let options = document.querySelectorAll('#select option');
 console.log(options.length); // 3
 let select = document.querySelector('#select');
 console.log(select.querySelectorAll('option').length); // 3
}

// Пункты как массив: select перебирается циклом, доступ по номеру
{
 let select = document.querySelector('#select');
 for (let option of select) {
  console.log(option.text);
 }
 console.log(select[0].text); // 'один'
}

// Работа с пунктами: свойства text, value и selected у option
{
 let select = document.querySelector('#select');
 let option = select[0];
 console.log(option.text); // 'один'
 console.log(option.value); // 'one'
 console.log(option.selected); // false
 let out = document.querySelector('#selOut');
 let marks = '';
 for (let item of select) {
  marks += item.selected ? '+' : '-';
 }
 out.textContent = marks; // '-+-'
}

// Выбор пункта списка: ставим selected прямо у option
{
 let select = document.querySelector('#select');
 let button = document.querySelector('#selLast');
 button.addEventListener('click', function() {
  select[select.length - 1].selected = true;
  console.log(select.value); // 'three'
 });
}

// Получение выбранного пункта: option по selectedIndex
{
 let select = document.querySelector('#select');
 let button = document.querySelector('#selMark');
 button.addEventListener('click', function() {
  let option = select[select.selectedIndex];
  option.text = option.text + '!';
  console.log(option.text);
 });
}
