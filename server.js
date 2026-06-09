import express from 'express';
const app = express();
const PORT = 3000;
const products = [
    { id: 1, name: "Ноутбук Apple MacBook Air", price: 45000, category: "Електроніка" },
    { id: 2, name: "Смартфон Samsung Galaxy", price: 25000, category: "Електроніка" },
    { id: 3, name: "Крісло ергономічне", price: 8000, category: "Меблі" },
    { id: 4, name: "Бездротові навушники", price: 3500, category: "Електроніка" },
    { id: 5, name: "Стіл робочий лофт", price: 6200, category: "Меблі" },
    { id: 6, name: "Кавомашина автоматична", price: 18500, category: "Побутова техніка" },
    { id: 7, name: "Зволожувач повітря", price: 1900, category: "Побутова техніка" },
    { id: 8, name: "Смарт-годинник", price: 5400, category: "Електроніка" },
    { id: 9, name: "Лампа настільна LED", price: 1200, category: "Освітлення" }
];

app.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    next();
});

app.get('/api/products', (req, res) => {
    res.json(products);
});

// Запуск сервера
app.listen(PORT, () => {
    console.log(`Бекенд-сервер запущено на http://localhost:${PORT}`);
});