# Полина Ишукова — портфолио

Одностраничный сайт-портфолио графического дизайнера для архитектуры и интерьеров. Чистый HTML/CSS без сборки.

## Структура

```
index.html            страница: шапка, работы, услуги, о себе, контакты
assets/css/style.css  стили (сетка 12 колонок, палитра в :root)
assets/js/main.js     появление блоков при прокрутке
assets/img/           картинки — сейчас ЗАГЛУШКИ
tools/                служебные скрипты
_private/             настоящие картинки и исходники (не в git)
```

## Заглушки → настоящие картинки

Имена файлов заглушек совпадают с настоящими в `_private/img`. Заменить все:

```powershell
Copy-Item _private\img\*.jpg assets\img\ -Force
```

Пересоздать заглушки: `powershell -File tools\placeholders-local.ps1`.

## Просмотр

Открыть `index.html` в браузере.

## Публикация (GitHub Pages)

Pages на бесплатном аккаунте работает только для публичного репозитория:

```powershell
gh repo edit computer-cat-hub/polina-portfolio --visibility public --accept-visibility-change-consequences
gh api -X POST repos/computer-cat-hub/polina-portfolio/pages -f "source[branch]=main" -f "source[path]=/"
```

Адрес: https://computer-cat-hub.github.io/polina-portfolio/
