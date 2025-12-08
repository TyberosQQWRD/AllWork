const phrases = [
    "отправить другу смешную гифку",
    "посмотрю скидки на авиабилеты",
    "разберусь, о чем поют реперы",
    "расставлю книги на полке по цвету",
    "узнаю про зарплаты Сан-франциско",
];

const GetRandomPhrses = (arr) => {
    const randomIndex = Math.floor(Math.random() * (arr.length));
console.log(arr[randomIndex]);
}

GetRandomPhrses(phrases)

