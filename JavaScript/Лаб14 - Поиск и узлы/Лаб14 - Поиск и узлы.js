// Нахождение потомков: firstElementChild, lastElementChild, children
{
 let list = document.querySelector('#list');
 list.firstElementChild.style.color = 'red';
 list.lastElementChild.style.color = 'blue';
 console.log(list.children.length); // 3
 for (let li of list.children) {
  li.textContent = li.textContent + '!';
 }
 console.log(list.children[0].textContent); // 'text!'
}

// Нахождение родителя: parentElement
{
 let deep = document.querySelector('#deep');
 deep.parentElement.style.border = '2px solid red';
 console.log(deep.parentElement.id); // 'inner'
}

// Поиск всех родителей: closest
{
 let elem = document.querySelector('#elem');
 console.log(elem.closest('div').className); // 'www'
 console.log(elem.closest('.www').tagName); // 'P'
 console.log(elem.closest('header').tagName); // 'HEADER'
}

// Поиск соседей: previousElementSibling, nextElementSibling
{
 let mid = document.querySelector('#mid');
 mid.previousElementSibling.textContent += '!';
 mid.nextElementSibling.textContent += '!';
 mid.nextElementSibling.nextElementSibling.textContent += '!';
 console.log(mid.previousElementSibling.textContent); // 'text2!'
 let prev = mid.previousElementSibling;
 let next = mid.nextElementSibling;
 let temp = prev.textContent;
 prev.textContent = next.textContent;
 next.textContent = temp;
 console.log(prev.textContent, next.textContent); // 'text4! text2!'
}

// Поиск элемента по id: getElementById
{
 let box = document.getElementById('box');
 box.textContent = 'Текст в блоке #box';
 console.log(box.textContent); // 'Текст в блоке #box'
}

// Поиск по имени тега: getElementsByTagName
{
 let lis = document.getElementsByTagName('li');
 console.log(lis.length); // 12
 let tags = document.getElementById('tags');
 for (let li of tags.getElementsByTagName('li')) {
  li.style.color = 'green';
 }
}

// Поиск по имени класса: getElementsByClassName
{
 let notes = document.getElementsByClassName('note');
 console.log(notes.length); // 2
 for (let note of notes) {
  note.style.color = 'red';
 }
}

// Поиск внутри элемента: querySelectorAll у родителя
{
 let parent = document.querySelector('#parent');
 let elems1 = parent.querySelectorAll('.www');
 let elems2 = parent.querySelectorAll('.ggg');
 console.log(elems1.length); // 2
 console.log(elems2.length); // 1
}

// Узлы: firstChild, lastChild, nextSibling, previousSibling
{
 let elem = document.querySelector('#nodes');
 console.log(elem.firstChild); // комментарий
 console.log(elem.firstElementChild); // тег span
 console.log(elem.lastChild); // тег span
 console.log(elem.lastElementChild); // тег span
 let span = elem.firstElementChild;
 console.log(span.previousSibling); // текстовый узел 'text'
 console.log(span.previousElementSibling); // null
 console.log(elem.firstChild.nextSibling); // текстовый узел 'text'
 console.log(elem.firstChild.nextElementSibling); // тег span
}

// Перебор узлов циклом: childNodes
{
 let elem = document.querySelector('#mix');
 console.log(elem.childNodes[0]); // текстовый узел 'txt'
 console.log(elem.childNodes.length); // 6
 for (let node of elem.childNodes) {
  console.log(node);
 }
}

// Название узлов: nodeName
{
 let elem = document.querySelector('#mix');
 for (let node of elem.childNodes) {
  console.log(node.nodeName); // '#text', 'B', '#comment'
 }
}

// Тип узлов: nodeType
{
 let elem = document.querySelector('#mix');
 for (let node of elem.childNodes) {
  if (node.nodeType == 1 || node.nodeType == 3) {
   console.log(node.nodeType, node.nodeName); // 1 'B' или 3 '#text'
  }
 }
}

// Текст узлов: data, textContent, innerHTML
{
 let elem = document.querySelector('#mix');
 for (let node of elem.childNodes) {
  if (node.nodeType == 3 || node.nodeType == 8) {
   console.log(node.data); // 'txt' или 'com'
  }
  if (node.nodeType == 1) {
   console.log(node.innerHTML); // 'tag'
  }
  console.log(node.textContent);
 }
 for (let node of elem.childNodes) {
  if (node.nodeType == 3) {
   node.data += ' (тип ' + node.nodeType + ')';
  }
 }
 console.log(elem.childNodes[0].data); // 'txt (тип 3)'
}
