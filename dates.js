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
// Exact edition records; sources/rights are preserved in guest-cover-manifest.json.
const guestCoverRecords = {"24":{"src":"https://covers.openlibrary.org/b/id/14364427-M.jpg?default=false","status":"remote","page":"https://openlibrary.org/books/OL48581885M","label":"Open Library","lang":"ru","edition":"Dandelion Wine","format":null,"credit":null,"license":null},"25":{"src":"https://covers.openlibrary.org/b/id/14817380-M.jpg?default=false","status":"remote","page":"https://openlibrary.org/books/OL53899296M","label":"Open Library","lang":"uk","edition":"Манюня","format":null,"credit":null,"license":null},"26":{"src":"guest-covers/26.webp","status":"local","page":"https://standardebooks.org/ebooks/jerome-k-jerome/three-men-in-a-boat","label":"Standard Ebooks","lang":"en","edition":"Three Men in a Boat","format":null,"credit":null,"license":null},"27":{"src":"https://covers.openlibrary.org/b/id/9150553-M.jpg?default=false","status":"remote","page":"https://openlibrary.org/books/OL27724238M","label":"Open Library","lang":null,"edition":"Алые паруса: Феерия","format":null,"credit":null,"license":null},"28":{"src":"guest-covers/28.webp","status":"local","page":"https://standardebooks.org/ebooks/jane-austen/pride-and-prejudice","label":"Standard Ebooks","lang":"en","edition":"Pride and Prejudice","format":null,"credit":null,"license":null},"29":{"src":"guest-covers/29.webp","status":"local","page":"https://standardebooks.org/ebooks/louisa-may-alcott/little-women","label":"Standard Ebooks","lang":"en","edition":"Little Women","format":null,"credit":null,"license":null},"30":{"src":"https://covers.openlibrary.org/b/id/15355667-M.jpg?default=false","status":"remote","page":"https://openlibrary.org/books/OL63441459M","label":"Open Library","lang":"en","edition":"The Twelve Chairs","format":null,"credit":null,"license":null},"31":{"src":"guest-covers/31.webp","status":"local","page":"https://standardebooks.org/ebooks/eleanor-h-porter/pollyanna","label":"Standard Ebooks","lang":"en","edition":"Pollyanna","format":null,"credit":null,"license":null},"32":{"src":"guest-covers/32.webp","status":"local","page":"https://standardebooks.org/ebooks/l-m-montgomery/anne-of-green-gables","label":"Standard Ebooks","lang":"en","edition":"Anne of Green Gables","format":null,"credit":null,"license":null},"33":{"src":"https://covers.openlibrary.org/b/id/12087432-M.jpg?default=false","status":"remote","page":"https://openlibrary.org/books/OL35273987M","label":"Open Library","lang":"ru","edition":"Капитанская дочка","format":null,"credit":null,"license":null},"34":{"src":"https://covers.openlibrary.org/b/id/10778405-M.jpg?default=false","status":"remote","page":"https://openlibrary.org/books/OL32117993M","label":"Open Library","lang":"fr","edition":"Le petit prince","format":null,"credit":null,"license":null},"35":{"src":"https://covers.openlibrary.org/b/id/53906-M.jpg?default=false","status":"remote","page":"https://openlibrary.org/books/OL2033228M","label":"Open Library","lang":"en","edition":"Fried Green Tomatoes at the Whistle Stop Cafe","format":null,"credit":null,"license":null},"36":{"src":"https://covers.openlibrary.org/b/id/9264568-M.jpg?default=false","status":"remote","page":"https://openlibrary.org/books/OL11071785M","label":"Open Library","lang":"en","edition":"And Then There Were None","format":null,"credit":null,"license":null},"37":{"src":"guest-covers/37.webp","status":"local","page":"https://standardebooks.org/ebooks/arthur-conan-doyle/the-hound-of-the-baskervilles","label":"Standard Ebooks","lang":"en","edition":"The Hound of the Baskervilles","format":null,"credit":null,"license":null},"38":{"src":"https://covers.openlibrary.org/b/id/11592462-M.jpg?default=false","status":"remote","page":"https://openlibrary.org/books/OL23075825M","label":"Open Library","lang":"ru","edition":"Azazelʹ","format":null,"credit":null,"license":null},"39":{"src":"https://covers.openlibrary.org/b/id/11165465-M.jpg?default=false","status":"remote","page":"https://openlibrary.org/books/OL28635765M","label":"Open Library","lang":"en","edition":"Murder on the Orient Express","format":null,"credit":null,"license":null},"40":{"src":"https://covers.openlibrary.org/b/id/15023290-M.jpg?default=false","status":"remote","page":"https://openlibrary.org/books/OL50561212M","label":"Open Library","lang":"en","edition":"The Name of the Rose (Helen and Kurt Wolff Books)","format":null,"credit":null,"license":null},"41":{"src":"https://covers.openlibrary.org/b/id/15371034-M.jpg?default=false","status":"remote","page":"https://openlibrary.org/books/OL59011753M","label":"Open Library","lang":"en","edition":"Rebecca","format":null,"credit":null,"license":null},"42":{"src":"https://covers.openlibrary.org/b/id/12514334-M.jpg?default=false","status":"remote","page":"https://openlibrary.org/books/OL29302266M","label":"Open Library","lang":"en","edition":"Queen of Spades","format":null,"credit":null,"license":null},"43":{"src":"https://covers.openlibrary.org/b/id/15479019-M.jpg?default=false","status":"remote","page":"https://openlibrary.org/books/OL60320962M","label":"Open Library","lang":"en","edition":"The Girl With the Dragon Tattoo","format":null,"credit":null,"license":null},"44":{"src":"https://covers.openlibrary.org/b/id/8368314-M.jpg?default=false","status":"remote","page":"https://openlibrary.org/books/OL25651771M","label":"Open Library","lang":"en","edition":"Gone Girl","format":null,"credit":null,"license":null},"45":{"src":"https://covers.openlibrary.org/b/id/28990-M.jpg?default=false","status":"remote","page":"https://openlibrary.org/books/OL9233201M","label":"Open Library","lang":"en","edition":"Shutter Island","format":null,"credit":null,"license":null},"46":{"src":"https://covers.openlibrary.org/b/id/6873371-M.jpg?default=false","status":"remote","page":"https://openlibrary.org/books/OL24929731M","label":"Open Library","lang":"en","edition":"Nightwatch","format":null,"credit":null,"license":null},"47":{"src":"https://covers.openlibrary.org/b/id/10859955-M.jpg?default=false","status":"remote","page":"https://openlibrary.org/books/OL32212742M","label":"Open Library","lang":"ru","edition":"Понедельник начинается в субботу","format":null,"credit":null,"license":null},"48":{"src":"https://covers.openlibrary.org/b/id/8093841-M.jpg?default=false","status":"remote","page":"https://openlibrary.org/books/OL25173786M","label":"Open Library","lang":"en","edition":"Roadside Picnic","format":null,"credit":null,"license":null},"49":{"src":"https://covers.openlibrary.org/b/id/12373737-M.jpg?default=false","status":"remote","page":"https://openlibrary.org/books/OL26461500M","label":"Open Library","lang":"en","edition":"The Master and Margarita","format":null,"credit":null,"license":null},"50":{"src":"https://covers.openlibrary.org/b/id/11065702-M.jpg?default=false","status":"remote","page":"https://openlibrary.org/books/OL32029023M","label":"Open Library","lang":"en","edition":"The Hobbit","format":null,"credit":null,"license":null},"51":{"src":"https://covers.openlibrary.org/b/id/284504-M.jpg?default=false","status":"remote","page":"https://openlibrary.org/books/OL7525230M","label":"Open Library","lang":"en","edition":"Dune","format":null,"credit":null,"license":null},"52":{"src":"guest-covers/52.webp","status":"local","page":"https://standardebooks.org/ebooks/yevgeny-zamyatin/we/gregory-zilboorg","label":"Standard Ebooks","lang":"en","edition":"We","format":null,"credit":null,"license":null},"53":{"src":"https://covers.openlibrary.org/b/id/11260544-M.jpg?default=false","status":"remote","page":"https://openlibrary.org/books/OL7577172M","label":"Open Library","lang":"en","edition":"1984","format":null,"credit":null,"license":null},"54":{"src":"guest-covers/54.webp","status":"local","page":"https://standardebooks.org/ebooks/robert-louis-stevenson/treasure-island","label":"Standard Ebooks","lang":"en","edition":"Treasure Island","format":null,"credit":null,"license":null},"55":{"src":"https://covers.openlibrary.org/b/id/7355968-M.jpg?default=false","status":"remote","page":"https://openlibrary.org/books/OL25726767M","label":"Open Library","lang":"en","edition":"Harry Potter and the Philosopher's Stone","format":null,"credit":null,"license":null},"56":{"src":"https://covers.openlibrary.org/b/id/15098586-M.jpg?default=false","status":"remote","page":"https://openlibrary.org/books/OL42854939M","label":"Open Library","lang":"ru","edition":"Метро 2033","format":null,"credit":null,"license":null},"57":{"src":"guest-covers/57.webp","status":"local","page":"https://standardebooks.org/ebooks/lewis-carroll/alices-adventures-in-wonderland/john-tenniel","label":"Standard Ebooks","lang":"en","edition":"Alice’s Adventures in Wonderland","format":null,"credit":null,"license":null},"58":{"src":"guest-covers/58.webp","status":"local","page":"https://standardebooks.org/ebooks/jack-london/the-sea-wolf","label":"Standard Ebooks","lang":"en","edition":"The Sea-Wolf","format":null,"credit":null,"license":null},"59":{"src":"https://covers.openlibrary.org/b/id/14341918-M.jpg?default=false","status":"remote","page":"https://openlibrary.org/books/OL48110823M","label":"Open Library","lang":"ru","edition":"Человек-амфибия","format":null,"credit":null,"license":null},"60":{"src":"guest-covers/60.webp","status":"local","page":"https://standardebooks.org/ebooks/leo-tolstoy/anna-karenina/constance-garnett","label":"Standard Ebooks","lang":"en","edition":"Anna Karenina","format":null,"credit":null,"license":null},"61":{"src":"guest-covers/61.webp","status":"local","page":"https://standardebooks.org/ebooks/leo-tolstoy/war-and-peace/louise-maude_aylmer-maude","label":"Standard Ebooks","lang":"en","edition":"War and Peace","format":null,"credit":null,"license":null},"62":{"src":"guest-covers/62.webp","status":"local","page":"https://standardebooks.org/ebooks/fyodor-dostoevsky/crime-and-punishment/constance-garnett","label":"Standard Ebooks","lang":"en","edition":"Crime and Punishment","format":null,"credit":null,"license":null},"63":{"src":"guest-covers/63.webp","status":"local","page":"https://standardebooks.org/ebooks/ivan-turgenev/fathers-and-children/constance-garnett","label":"Standard Ebooks","lang":"en","edition":"Fathers and Children","format":null,"credit":null,"license":null},"64":{"src":"https://covers.openlibrary.org/b/id/104393-M.jpg?default=false","status":"remote","page":"https://openlibrary.org/books/OL7355517M","label":"Open Library","lang":"en","edition":"Oblomov","format":null,"credit":null,"license":null},"65":{"src":"https://covers.openlibrary.org/b/id/104294-M.jpg?default=false","status":"remote","page":"https://openlibrary.org/books/OL3971040M","label":"Open Library","lang":"en","edition":"A Hero of Our Time","format":null,"credit":null,"license":null},"66":{"src":"guest-covers/66.webp","status":"local","page":"https://standardebooks.org/ebooks/alexander-pushkin/eugene-onegin/henry-spalding","label":"Standard Ebooks","lang":"en","edition":"Eugene Onegin","format":null,"credit":null,"license":null},"67":{"src":"https://books.google.com/books/content?id=s4l-EAAAQBAJ&printsec=frontcover&img=1&zoom=1","status":"remote","page":"https://books.google.com/books?id=s4l-EAAAQBAJ","label":"Google Books","lang":"ru","edition":"Тихий Дон","format":"ebook","credit":null,"license":null},"68":{"src":"https://covers.openlibrary.org/b/id/15162569-M.jpg?default=false","status":"remote","page":"https://openlibrary.org/books/OL9242848M","label":"Open Library","lang":"en","edition":"To Kill a Mockingbird","format":null,"credit":null,"license":null},"69":{"src":"https://covers.openlibrary.org/b/id/38980-M.jpg?default=false","status":"remote","page":"https://openlibrary.org/books/OL9238195M","label":"Open Library","lang":"en","edition":"One Hundred Years of Solitude","format":null,"credit":null,"license":null},"70":{"src":"guest-covers/70.webp","status":"local","page":"https://standardebooks.org/ebooks/f-scott-fitzgerald/the-great-gatsby","label":"Standard Ebooks","lang":"en","edition":"The Great Gatsby","format":null,"credit":null,"license":null},"71":{"src":"https://covers.openlibrary.org/b/id/8435062-M.jpg?default=false","status":"remote","page":"https://openlibrary.org/books/OL26781683M","label":"Open Library","lang":"en","edition":"Flowers for Algernon","format":null,"credit":null,"license":null},"72":{"src":"https://covers.openlibrary.org/b/id/569566-M.jpg?default=false","status":"remote","page":"https://openlibrary.org/books/OL7875227M","label":"Open Library","lang":"en","edition":"Heart of a Dog","format":null,"credit":null,"license":null},"73":{"src":"guest-covers/73.webp","status":"local","page":"https://standardebooks.org/ebooks/nikolai-gogol/dead-souls/c-j-hogarth","label":"Standard Ebooks","lang":"en","edition":"Dead Souls","format":null,"credit":null,"license":null},"74":{"src":"guest-covers/74.webp","status":"local","page":"https://standardebooks.org/ebooks/oscar-wilde/the-picture-of-dorian-gray","label":"Standard Ebooks","lang":"en","edition":"The Picture of Dorian Gray","format":null,"credit":null,"license":null},"75":{"src":"guest-covers/75.webp","status":"local","page":"https://commons.wikimedia.org/wiki/File:Franz_Kafka_Die_Verwandlung_1916_Orig.-Pappband.jpg","label":"Wikimedia Commons","lang":"de","edition":"Die Verwandlung","format":null,"credit":"Фото H.-P.Haack · CC BY 3.0 · WebP","license":"https://creativecommons.org/licenses/by/3.0/"},"76":{"src":"https://covers.openlibrary.org/b/id/15162572-M.jpg?default=false","status":"remote","page":"https://openlibrary.org/books/OL26295928M","label":"Open Library","lang":"en","edition":"Fahrenheit 451","format":null,"credit":null,"license":null},"77":{"src":"https://covers.openlibrary.org/b/id/5767329-M.jpg?default=false","status":"remote","page":"https://openlibrary.org/books/OL7146822M","label":"Open Library","lang":"en","edition":"Mumu","format":null,"credit":null,"license":null},"78":{"src":"https://books.google.com/books/content?id=bf54DwAAQBAJ&printsec=frontcover&img=1&zoom=1","status":"remote","page":"https://books.google.com/books?id=bf54DwAAQBAJ","label":"Google Books","lang":"ru","edition":"Человек в футляре","format":"ebook","credit":null,"license":null},"79":{"src":"https://covers.openlibrary.org/b/id/1825194-M.jpg?default=false","status":"remote","page":"https://openlibrary.org/books/OL9305653M","label":"Open Library","lang":"en","edition":"The Overcoat [EasyRead Edition]","format":null,"credit":null,"license":null},"80":{"src":"https://covers.openlibrary.org/b/id/15275294-M.jpg?default=false","status":"remote","page":"https://openlibrary.org/books/OL31677688M","label":"Open Library","lang":"en","edition":"Animal Farm","format":null,"credit":null,"license":null},"81":{"src":"https://covers.openlibrary.org/b/id/15266921-M.jpg?default=false","status":"remote","page":"https://openlibrary.org/books/OL16825665M","label":"Open Library","lang":"en","edition":"The Old Man and the Sea","format":null,"credit":null,"license":null},"82":{"src":"https://covers.openlibrary.org/b/id/15172531-M.jpg?default=false","status":"remote","page":"https://openlibrary.org/books/OL61363001M","label":"Open Library","lang":"en","edition":"The Catcher in the Rye","format":null,"credit":null,"license":null},"83":{"src":"https://covers.openlibrary.org/b/id/475057-M.jpg?default=false","status":"remote","page":"https://openlibrary.org/books/OL7948594M","label":"Open Library","lang":"en","edition":"Jonathan Livingston Seagull","format":null,"credit":null,"license":null}}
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
  const mini='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)
  const coverSource=guestCoverRecords[i]
  const cover=coverSource?.src || mini
  return {...b,cover,mini,coverSource,id:i}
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
  const img=prize.querySelector('img')
  img?.removeAttribute('data-mini')
  const coverCredit=document.createElement('small')
  coverCredit.className='guest-cover-credit'
  coverCredit.style.cssText='display:block;margin-top:8px;font-size:11px;line-height:1.35;opacity:.82;text-align:center'
  const coverStatus=document.createElement('span')
  coverStatus.style.display='inline'
  coverCredit.append(coverStatus)
  const coverRecord=book.coverSource
  const languageNames={en:'англ.',eng:'англ.',ru:'рус.',rus:'рус.',uk:'укр.',ukr:'укр.',fr:'фр.',fre:'фр.',de:'нем.',ger:'нем.',it:'итал.',ita:'итал.',es:'исп.',spa:'исп.'}
  if(coverRecord?.page){
    const link=document.createElement('a')
    link.href=coverRecord.page
    link.target='_blank'
    link.rel='noopener noreferrer'
    link.textContent=coverRecord.label
    link.title=coverRecord.edition || book.title
    link.style.textDecoration='underline'
    coverCredit.append(' · ',link)
    if(coverRecord.credit && coverRecord.license){
      const rightsLink=document.createElement('a')
      rightsLink.href=coverRecord.license;rightsLink.target='_blank';rightsLink.rel='noopener noreferrer';rightsLink.textContent=coverRecord.credit;rightsLink.style.textDecoration='underline'
      coverCredit.append(' · ',rightsLink)
    }
  }
  reveal.after(coverCredit)
  const fallbackShown=()=>!coverRecord?.src || img?.getAttribute('src')===book.mini
  const updateCover=()=>{coverStatus.textContent=fallbackShown()?'Оригинальная обложка недоступна · карточка Shelfcare':(coverRecord?.format==='audiobook'?'Обложка аудиоиздания':coverRecord?.format==='volume'?'Обложка отдельного тома':coverRecord?.format==='ebook'?'Обложка электронной книги':'Обложка издания')+(languageNames[coverRecord?.lang]?' ('+languageNames[coverRecord.lang]+')':'')}
  const useFallback=()=>{if(img && img.getAttribute('src')!==book.mini)img.src=book.mini;updateCover()}
  if(img){
    img.addEventListener('error',useFallback)
    img.addEventListener('load',()=>{if(img.naturalWidth<=2||img.naturalHeight<=2)useFallback();else updateCover()})
    if(img.complete && (!img.naturalWidth || img.naturalWidth<=2))useFallback()
  }
  updateCover()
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
