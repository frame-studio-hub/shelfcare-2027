import { readerLocalKey, set } from './ui.js'
// Each shelf has a separate shuffle bag. Keep recommendations outside the club catalogue.
const groups = [
`Вино из одуванчиков|Рэй Брэдбери|Лето в бутылке · Новые кеды · Двенадцать лет
Манюня|Наринэ Абгарян|Две подруги · Южный город · Строгая Ба
Трое в лодке, не считая собаки|Джером К. Джером|Темза · Сборы в дорогу · Фокстерьер
Алые паруса|Александр Грин|Море · Давнее обещание · Красный шёлк
Гордость и предубеждение|Джейн Остин|Сёстры · Бал · Первое впечатление
Маленькие женщины|Луиза Мэй Олкотт|Четыре сестры · Пьесы на чердаке · Рождество
Двенадцать стульев|Илья Ильф и Евгений Петров|Гарнитур · Погоня · Великий комбинатор
Поллианна|Элинор Портер|Новый дом · Игра в радость · Соседи
Аня из Зелёных Мезонинов|Люси Мод Монтгомери|Остров · Рыжие косы · Воображение
Капитанская дочка|Александр Пушкин|Метель · Заячий тулуп · Верность слову
Маленький принц|Антуан де Сент-Экзюпери|Пустыня · Одна роза · Дружба
Жареные зелёные помидоры в кафе «Полустанок»|Фэнни Флэгг|Кафе · Старая станция · Дружба`,
`И никого не стало|Агата Кристи|Остров · Десять гостей · Считалка
Собака Баскервилей|Артур Конан Дойл|Туман · Родовое проклятие · Торфяники
Азазель|Борис Акунин|Москва · Загадка в саду · Юный сыщик
Убийство в Восточном экспрессе|Агата Кристи|Заносы · Купе · Алиби
Имя розы|Умберто Эко|Аббатство · Лабиринт · Рукопись
Ребекка|Дафна дю Морье|Поместье · Безымянная рассказчица · Чужая тень
Пиковая дама|Александр Пушкин|Старая графиня · Три карты · Роковая тайна
Девушка с татуировкой дракона|Стиг Ларссон|Исчезновение · Семейный архив · Остров
Исчезнувшая|Гиллиан Флинн|Годовщина · Дневник · Две версии
Остров проклятых|Деннис Лихэйн|Шторм · Закрытая клиника · Расследование
Ночной дозор|Сергей Лукьяненко|Москва · Сумрак · Равновесие
Понедельник начинается в субботу|Аркадий и Борис Стругацкие|НИИ · Избушка · Программист`,
`Пикник на обочине|Аркадий и Борис Стругацкие|Запретная зона · Сталкер · Одно желание
Мастер и Маргарита|Михаил Булгаков|Бал · Чёрный кот · Сгоревшая рукопись
Хоббит|Джон Р. Р. Толкин|Нора · Неожиданное путешествие · Дракон
Дюна|Фрэнк Герберт|Песок · Вода на вес золота · Пророчество
Мы|Евгений Замятин|Стеклянный город · Номера · Дневник
1984|Джордж Оруэлл|Большой Брат · Новояз · Запретная память
Остров сокровищ|Роберт Льюис Стивенсон|Трактир · Пират · Старая карта
Гарри Поттер и философский камень|Дж. К. Роулинг|Письмо из Хогвартса · Косой переулок · Шахматная доска
Метро 2033|Дмитрий Глуховский|Тоннели · Москва · Последнее убежище
Алиса в Стране чудес|Льюис Кэрролл|Белый кролик · Часы · Чаепитие
Морской волк|Джек Лондон|Шхуна · Капитан · Воля
Человек-амфибия|Александр Беляев|Буэнос-Айрес · Подводный мир · Тайна врача`,
`Анна Каренина|Лев Толстой|Поезд · Светское общество · Выбор
Война и мир|Лев Толстой|Первый бал · Несколько семей · 1812 год
Преступление и наказание|Фёдор Достоевский|Петербург · Бывший студент · Совесть
Отцы и дети|Иван Тургенев|Имение · Нигилизм · Спор поколений
Обломов|Иван Гончаров|Диван · Несостоявшиеся планы · Любовь
Герой нашего времени|Михаил Лермонтов|Кавказ · Чужой дневник · Дуэль
Евгений Онегин|Александр Пушкин|Письмо · Деревня · Роман в стихах
Тихий Дон|Михаил Шолохов|Станица · Любовь · Раскол
Убить пересмешника|Харпер Ли|Юг США · Суд · Детский взгляд
Сто лет одиночества|Габриэль Гарсиа Маркес|Семь поколений · Город · Лёд
Великий Гэтсби|Фрэнсис Скотт Фицджеральд|Вечеринки · Зелёный огонёк · Прошлое
Цветы для Элджернона|Дэниел Киз|Эксперимент · Дневник · Мышь`,
`Собачье сердце|Михаил Булгаков|Профессор · Эксперимент · Москва
Мёртвые души|Николай Гоголь|Бричка · Сделка · Уездный город
Портрет Дориана Грея|Оскар Уайльд|Художник · Красота · Запертая комната
Превращение|Франц Кафка|Утро · Необычное тело · Закрытая дверь
451 градус по Фаренгейту|Рэй Брэдбери|Пожарный · Огонь · Хранители книг
Муму|Иван Тургенев|Дворник · Собака · Безмолвие
Человек в футляре|Антон Чехов|Калоши · Учитель · Страх перемен
Шинель|Николай Гоголь|Петербург · Чиновник · Обновка
Скотный двор|Джордж Оруэлл|Ферма · Восстание · Семь заповедей
Старик и море|Эрнест Хемингуэй|Лодка в Гольфстриме · Восемьдесят четыре дня · Марлин
Над пропастью во ржи|Джером Д. Сэлинджер|Нью-Йорк · Красная шапка · Побег из школы
Чайка по имени Джонатан Ливингстон|Ричард Бах|Стая · Высота · Свобода`
]
export const guests = groups.flatMap((group,mood)=>group.split('\n').map(line=>{
  const [title,author,hint]=line.split('|')
  return {title,author,hint,mood}
}))
export function guestBook(i) {
  const b=guests[i-24]
  const color=['#935138','#3e304f','#214451','#802844','#254c44'][b.mood]
  // SVG <text> works in an <img> even in web views that suppress foreignObject.
  const escape=s=>s.replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'})[ch])
  const lines=(value,limit)=>{
    const rows=[]
    for(const word of value.split(/\s+/)){
      const last=rows.length-1
      if(last>=0 && rows[last].length+word.length+1<=limit) rows[last]+=' '+word
      else rows.push(word)
    }
    return rows
  }
  const title=lines(b.title,16), author=lines(b.author,21)
  const titleLine=31, authorLine=22
  const y=265-(title.length*titleLine+author.length*authorLine+18)/2
  const block=(parts,first,step,size,style)=>parts.map((line,j)=>
    '<text x="150" y="'+Math.round(first+step*j)+'" font-size="'+size+'" '+style+'>'+escape(line)+'</text>'
  ).join('')
  const svg='<svg xmlns="http://www.w3.org/2000/svg" width="300" height="450" viewBox="0 0 300 450"><rect width="300" height="450" fill="'+color+'"/><rect x="14" y="14" width="272" height="422" stroke="#e3c187" fill="none"/><g fill="#ffebc8" text-anchor="middle" font-family="Georgia,serif"><text x="150" y="65" font-size="13" letter-spacing="4">SHELF CARE</text><text x="150" y="139" font-size="44">✦</text>'+block(title,y,titleLine,24,'font-weight="bold"')+block(author,y+title.length*titleLine+15,authorLine,18,'font-style="italic"')+'</g></svg>'
  const cover='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)
  return {...b,cover,mini:cover,id:i}
}
const wishKey='shelfcare.wishes.v1'
export function writeWishes(value) { return set(readerLocalKey(wishKey), value) }
export function readWishes() {
  try {
    const value=JSON.parse(localStorage.getItem(readerLocalKey(wishKey))||'[]')
    return Array.isArray(value)?[...new Set(value.filter(t=>typeof t==='string' && t.trim()))]:[]
  } catch { return [] }
}
export function offerGuest(dialog,book) {
  const actions=[...dialog.querySelectorAll('[data-book]')]
  for(const action of actions)action.removeAttribute('data-book')
  const reveal=dialog.querySelector('.reveal button'), prize=dialog.querySelector('.prize')
  prize.querySelector('img')?.removeAttribute('data-mini')
  reveal.querySelector('strong').textContent=book.title
  const note=document.createElement('small')
  reveal.append(note)
  const render=()=>{
    const active=readWishes().includes(book.title)
    note.textContent=active?'В списке желаний ✓ · Убрать':'Вне программы · Хочу прочитать ＋'
    for(const action of actions){
      action.setAttribute('aria-pressed',String(active))
      action.setAttribute('aria-label',(active?'Убрать из списка желаний: ':'Хочу прочитать: ')+book.title)
    }
  }
  render()
  // The shared unwrap animation resets the cover's label once it finishes.
  if(prize.disabled){
    const observer=new MutationObserver(()=>{if(!prize.disabled){render();observer.disconnect()}})
    observer.observe(prize,{attributes:true,attributeFilter:['disabled']})
  }
  for(const action of actions)action.onclick=()=>{
    const list=readWishes()
    try{if(!writeWishes(list.includes(book.title)?list.filter(t=>t!==book.title):[book.title,...list]))throw Error('storage');render()}
    catch{note.textContent='Не удалось сохранить на устройстве'}
  }
}

// Shared wishlist view for the full public website and the phone wrapper.
export function renderWishes(dialog) {
  const holder=dialog?.querySelector('[data-wish-list]')
  if(!holder)return
  function draw() {
    holder.replaceChildren()
    const list=readWishes()
    if(!list.length){
      const empty=document.createElement('p')
      empty.textContent='Список пока пуст. Найдите книгу в «Свидании вслепую».'
      holder.append(empty)
      return
    }
    for(const title of list){
      const row=document.createElement('div')
      row.className='wish-row'
      const label=document.createElement('span')
      label.textContent=title
      const remove=document.createElement('button')
      remove.type='button';remove.textContent='Убрать'
      remove.setAttribute('aria-label','Убрать из списка желаний: '+title)
      remove.onclick=()=>{
        try { if(!writeWishes(readWishes().filter(t=>t!==title)))throw Error('storage');draw();holder.querySelector('button')?.focus() }
        catch { const error=holder.querySelector('[role=status]')||document.createElement('p');error.setAttribute('role','status');error.textContent='Не удалось изменить список на устройстве.';holder.append(error) }
      }
      row.append(label,remove)
      holder.append(row)
    }
  }
  draw()
  const onIdentity=()=>{if(holder.isConnected && dialog.open)draw()}
  window.addEventListener('shelfcare:account',onIdentity)
  const cleanup=new MutationObserver(()=>{
    if(!holder.isConnected || !dialog.open){cleanup.disconnect();window.removeEventListener('shelfcare:account',onIdentity)}
  })
  cleanup.observe(dialog,{attributes:true,attributeFilter:['open'],childList:true,subtree:true})
}
