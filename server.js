const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.static(path.join(__dirname, 'public')));
const news = [
{id:1,title:'Chrome улучшает инструменты для PWA',category:'Браузеры',summary:'Новые возможности DevTools упрощают диагностику Service Worker и Cache Storage.'},
{id:2,title:'Почему App Shell ускоряет запуск',category:'Архитектура',summary:'Минимальный интерфейс приложения доступен сразу, даже при нестабильной сети.'},
{id:3,title:'HTTP-кэш и Cache Storage — не одно и то же',category:'Кэширование',summary:'Cache Storage даёт Service Worker программный контроль над Request и Response.'},
{id:4,title:'Manifest делает сайт устанавливаемым',category:'PWA',summary:'Название, иконки и режим standalone формируют опыт установленного приложения.'},
{id:5,title:'Offline-first интерфейсы',category:'UX',summary:'Хорошее приложение сохраняет полезные сценарии без интернета.'},
{id:6,title:'Версионирование кэша без мусора',category:'Практика',summary:'Удаляйте устаревшие кэши при активации новой версии Service Worker.'},
{id:7,title:'Клонирование Response перед cache.put',category:'JavaScript',summary:'clone позволяет отдать оригинал ответа и сохранить копию.'}
];
const tips = [
{id:1,title:'Cache-First',text:'Сначала кэш. Подходит для CSS, JS, иконок и шрифтов.'},
{id:2,title:'Network-First',text:'Сначала сеть, затем fallback на кэш. Для изменяющихся данных.'},
{id:3,title:'Stale-While-Revalidate',text:'Мгновенно отдаём кэш и обновляем его в фоне.'},
{id:4,title:'Response.clone()',text:'Клонируйте ответ перед сохранением в Cache Storage.'},
{id:5,title:'scope Service Worker',text:'Файл sw.js в корне public контролирует весь сайт, включая /api/.'}
];
app.get('/api/news',(_req,res)=>res.json({items:news,serverTime:new Date().toISOString()}));
app.get('/api/tips',(_req,res)=>setTimeout(()=>res.json({items:tips,updatedAt:new Date().toISOString()}),700));
app.listen(PORT,()=>console.log(`DevPulse запущен: http://localhost:${PORT}`));