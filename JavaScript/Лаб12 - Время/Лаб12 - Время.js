// Работа с объектом Date: получение частей текущей даты
{
 let date = new Date();
 console.log(date.getFullYear()); // год
 console.log(date.getMonth()); // месяц (с нуля)
 console.log(date.getDate()); // день
 console.log(date.getHours()); // часы
 console.log(date.getMinutes()); // минуты
 console.log(date.getSeconds()); // секунды
}

// Форматирование: дата в формате год-месяц-день с нулями
{
 function addZero(num) {
  if (num >= 0 && num <= 9) {
   return '0' + num;
  } else {
   return num;
  }
 }

 let date = new Date(2025, 2, 5);
 console.log(
  date.getFullYear() + '-' +
  addZero(date.getMonth() + 1) + '-' +
  addZero(date.getDate())
 ); // '2025-03-05'
}

// Смена формата даты: строка '2025-12-31' в '31/12/2025'
{
 let str = '2025-12-31';
 let arr = str.split('-');
 console.log(arr); // ['2025', '12', '31']
 console.log(arr[2] + '/' + arr[1] + '/' + arr[0]); // '31/12/2025'
 console.log(str.split('-').reverse().join('/')); // '31/12/2025'
}

// Получение дня недели
{
 let date = new Date(2025, 10, 5);
 let day = date.getDay();
 console.log(day); // 3 (0 - воскресенье)
 let days = ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'];
 console.log(days[day]); // 'ср'
}

// Вывод даты словом
{
 let months = [
  'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
  'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'
 ];
 let date = new Date(2025, 10, 5);
 console.log(date.getDate() + ' ' + months[date.getMonth()]);
 // '5 ноября'
}

// Установка времени: год, месяц, день, часы, минуты, секунды
{
 let date = new Date(2025, 10, 5, 12, 59, 59);
 console.log(date.getHours()); // 12
 console.log(date.getMinutes()); // 59
 console.log(date.getSeconds()); // 59
}

// Формат timestamp: миллисекунды с 1 января 1970 года
{
 let date = new Date(2015, 11, 4, 23, 59, 59);
 console.log(date.getTime());
 console.log(new Date(0).getFullYear()); // 1970
}

// Разность между timestamp
{
 let now = new Date();
 let date = new Date(2015, 11, 4, 23, 59, 59);
 let diff = now.getTime() - date.getTime();
 console.log(diff); // разница в миллисекундах
 console.log(diff / (1000 * 60)); // в минутах
 console.log(diff / (1000 * 60 * 60)); // в часах
}

// Разность объектов с датами
{
 let now = new Date();
 let date = new Date(2015, 4, 25, 12, 59, 59);
 let diff = now - date;
 console.log(diff); // разница в миллисекундах
 console.log(Math.floor(diff / (1000 * 60 * 60 * 24))); // дней
}

// Автоматическая корректировка дат
{
 console.log(new Date(2018, 0, 35).getDate()); // 4 (4 февраля)
 console.log(new Date(2018, 12, 1).getFullYear()); // 2019
 console.log(new Date(2018, 1, 0).getDate()); // 31 (31 января)
 console.log(new Date(2018, 1, -1).getDate()); // 30 (30 января)
 console.log(new Date(2018, -1, 1).getFullYear()); // 2017
 console.log(new Date(2018, 0, 1, 24, 0, 0).getDate()); // 2
 console.log(new Date(2018, 0, 1, 25, 0, 0).getHours()); // 1
 console.log(new Date(2018, 3, 31).getMonth()); // 4 (май, в апреле 30)
}

// Нахождение последнего дня месяца
{
 let date = new Date(2020, 3, 0);
 console.log(date.getDate()); // 31 (последний день марта)
}

// Определение високосного года
{
 let date = new Date(2020, 2, 0);
 if (date.getDate() == 29) {
  console.log('високосный');
 } else {
  console.log('обычный');
 }
}

// Проверка корректности даты
{
 function checkDate(year, month, day) {
  let date = new Date(year, month, day);
  return date.getFullYear() == year &&
   date.getMonth() == month && date.getDate() == day;
 }

 console.log(checkDate(2025, 0, 31)); // true
 console.log(checkDate(2025, 0, 32)); // false
}

// Получение дня текущего года
{
 let now = new Date();
 let date = new Date(now.getFullYear(), 2, 8);
 console.log(date.getDay()); // день недели 8 марта
}

// День следующего или предыдущего месяца
{
 let now = new Date();
 let date = new Date(now.getFullYear(), now.getMonth() - 1, 1);
 console.log(date.getDay()); // день недели 1 числа прошлого месяца
}

// День следующего или предыдущего года
{
 let now = new Date();
 let date = new Date(now.getFullYear() + 1, 0, 21);
 console.log(date.getDay()); // день недели 21 января следующего года
}

// Разность моментов
{
 let date1 = new Date();
 let date2 = new Date(2015, 4, 25, 12, 59, 59);
 console.log(date1 - date2); // разность в миллисекундах
}

// Момент времени дня: сегодня в 12:00 и завтра в 12:00
{
 let now = new Date();
 let y = now.getFullYear();
 let m = now.getMonth();
 let d = now.getDate();
 console.log(new Date(y, m, d, 12));
 console.log(new Date(y, m, d + 1, 12));
}

// Начало дня и конец дня
{
 let now = new Date();
 let y = now.getFullYear();
 let m = now.getMonth();
 let d = now.getDate();
 console.log(new Date(y, m, d)); // начало дня
 console.log(new Date(y, m, d, 23, 59, 59)); // конец дня
 console.log(new Date(y, m, d + 1)); // начало следующего дня
}

// Циклическая проверка моментов времени
{
 let year = new Date().getFullYear();
 for (let month = 0; month <= 11; month++) {
  let date = new Date(year, month, 1);
  if (date.getDay() == 0) {
   console.log(year + '-' + (month + 1) + '-1'); // воскресенье
  }
 }
}

// Строковое сравнение дат: формат год-месяц-день
{
 let date1 = '2020-12-01';
 let date2 = '2019-12-01';
 console.log(date1 > date2); // true
}

// Сравнение даты без года
{
 let date1 = '12-01';
 let date2 = '11-01';
 console.log(date1 > date2); // true
}

// Попадание даты в промежуток
{
 let date = '08-20';
 if (date >= '01-01' && date <= '03-08') {
  console.log('1 промежуток');
 }
 if (date >= '03-09' && date <= '06-17') {
  console.log('2 промежуток');
 }
 if (date >= '06-18' && date <= '12-31') {
  console.log('3 промежуток'); // выведется это
 }
}

// Сравнение объектов с датой
{
 let date1 = new Date(2020, 1, 1);
 let date2 = new Date(2019, 1, 1);
 console.log(date1 > date2); // true
 console.log(date1 < date2); // false
 console.log(date1.getTime() == new Date(2020, 1, 1).getTime()); // true
}
