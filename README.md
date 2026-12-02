# Сайт «Угасающего Фонаря»

Страница игры: где играть (браузер, Telegram, Android, iPhone) и работает ли каждая версия, скриншоты, открытый код и Telegram-канал.

Сама игра — в репозитории [fading-lantern](https://github.com/claudeakk22834-star/fading-lantern).

## Как устроено

Обычная статичная страница без сборки: `index.html`, `style.css`, `site.js`, картинки в `img/`, шрифт в `fonts/`. Сайт работает на GitHub Pages: https://claudeakk22834-star.github.io/fading-lantern-site/ — после каждой отправки в ветку `main` он обновляется сам.

- **Статус версии** — атрибут `data-status` у строки в `index.html`: `ok` — «Работает» (фонарь горит), `off` — «Не работает» (фонарь погас).
- **Свет фонаря** на первом экране идёт за мышкой или пальцем (`site.js`). Если в системе включено «уменьшение движения», пламя не мерцает.
- **Гирлянда** появляется сама с 20 декабря по 14 января — как праздник в игре.

## Лицензия

Код и графика — [MIT](LICENSE), © 2026 heavencas1le. Шрифт Press Start 2P — SIL Open Font License ([fonts/OFL.txt](fonts/OFL.txt)).
