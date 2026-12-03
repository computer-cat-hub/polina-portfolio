# Полина Ишукова — портфолио

Сайт-портфолио графического дизайнера для архитектуры и интерьеров. Next.js (статический экспорт), хостинг — GitHub Pages.

**Сайт:** https://computer-cat-hub.github.io/polina-portfolio/

## Структура

```
content/site.js        ВЕСЬ КОНТЕНТ: проекты, услуги, опыт, контакты — правится здесь
components/Sections.js разделы страницы (шапка, работы, услуги, о себе, контакты)
components/Img.js      картинка с учётом адреса /polina-portfolio
components/Reveal.js   появление блоков при прокрутке
app/layout.js          шрифты (Inter Tight, IBM Plex Mono, Cormorant Garamond), метаданные
app/page.js            порядок разделов
app/globals.css        стили: сетка 12 колонок, палитра в :root
public/img/            картинки — сейчас ЗАГЛУШКИ
tools/                 служебные скрипты
_private/              настоящие картинки и исходники (не в git)
.github/workflows/     сборка и деплой на Pages при каждом push в main
```

## Работа локально

```powershell
$env:NODE_OPTIONS = '--use-system-ca'   # корпоративная сеть, иначе npm не скачает пакеты
npm install
npm run dev     # http://localhost:3000
npm run build   # статический сайт в папке out/
```

## Заглушки → настоящие картинки

Имена файлов совпадают с настоящими в `_private/img`:

```powershell
Copy-Item _private\img\*.jpg public\img\ -Force
```

Пересоздать заглушки: `powershell -File tools\placeholders-local.ps1`.

## Деплой

Автоматически: `git push` в `main` → GitHub Actions собирает `out/` и публикует на Pages (1–2 минуты).
