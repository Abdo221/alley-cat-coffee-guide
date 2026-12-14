# Alley Cat coffee guide

The guest's side of the Alley Cat guide. A guest scans the QR code on their table, answers a few one-tap questions and finds a drink, with every tasting word explained. They end on an order summary to show the barista. Nothing is sent to the café: the barista takes the order as usual.

React 19, TypeScript 7, Vite 8, zod 4 and Vitest 5. You need Node 22.12 or newer.

```sh
npm install
npm run dev        # open http://localhost:5173/?table=7
npm test           # the rules, the data files and the layer boundaries
npm run build      # a static site in dist/
npm run preview    # serve dist/ locally
```

To try it on a phone on the same Wi-Fi, run `npm run dev -- --host` and open the address it prints.

## Data, config and code live apart

```
public/                          ← data and config, never compiled into the code
  config/app.json                café name, currency, languages, where the data is, URL parameter names
  data/menu/drinks.json          every drink: price, tags, tasting notes, process
  data/menu/guide.json           the questions and their answers
  data/locales/en/ui.json        screen text in English
  data/locales/en/menu.json      menu text in English: questions, answers, drink summaries, glossary
src/                             ← code only
tests/
```

The code knows one address, `./config`. Everything else comes from `config/app.json`, including where the data is. After `npm run build` the JSON files sit unchanged in `dist/config` and `dist/data`. You can edit them on the server without rebuilding, and guests see the change on their next visit.

## How the code reads

Each layer uses only the layers to its right:

```
views  →  hooks  →  services  →  repositories  →  model
React     screen     the rules:     read a JSON file    types only
          models     guide, prices,  and check it
                     texts, order
```

| Folder | What it holds |
|---|---|
| `src/model` | Plain types: `Drink`, `Guide`, `Route`, the text shapes. No imports from anywhere else. |
| `src/repositories` | Reads each file once, checks it against a zod schema, and turns a bad file into one error that lists every problem. |
| `src/services` | Pure rules: which drinks fit the answers, price ranges, plurals, the order sentence, addresses and their parents. No React. |
| `src/hooks` | Turns services into one model per screen, with everything already worded and formatted. |
| `src/views` | Draws a model. No rules, no data access and no words of its own. |
| `src/app` | The composition root: the one place that creates the repositories and services and wires them together. |

`tests/architecture.test.ts` checks every import against these rules. It also checks that only repositories call `fetch`, so a shortcut fails `npm test`.

Here is one screen's story: `DrinkScreen` asks `useDrinkScreen` for its model. The hook asks the drink service for the drink and the text service for the guest's language. The services ask the menu and text repositories. Those load `menu/drinks.json` and `locales/en/menu.json` once and check them. The view only draws what comes back.

## Back navigation

The address tells the guest's story, so the way back is always one step up:

| Address | Screen |
|---|---|
| `#/` | Welcome |
| `#/guide/coffee/black` | The question after Coffee → Black |
| `#/guide/coffee/black/filter/fruity/@esayas` | A drink found through the guide |
| `#/guide/…/@esayas/order` | The order summary |
| `#/menu` and `#/menu/@latte` | The full menu, and a drink chosen from it |

- The arrow in the top bar goes to the parent address (`parentOf` in `src/services/navigation.ts`).
- Each answer chip goes back to the question where that answer was given.
- The browser's own back button works too.

## Changing the menu

The menu lives in data only. Run `npm test` after a change: it names any answer that leads to no drinks, drinks that no path reaches, a missing translation, an unknown icon or tone, and loops in the questions.

### Add or change a drink

1. Add or change the drink in `data/menu/drinks.json`:
   - Prices are in cents: `450` is €4.50. Use `null` to show "Ask the barista".
   - Tags place the drink in the guide (see below).
2. Add its text under `drinks` in every language's `menu.json`: a summary, plus optional `tip`, `inside` and `orderPhrase`.
3. Explain each new tasting word or process under `glossary`.

### Tags decide where a drink appears

A drink appears after an answer when it carries that answer's id as a tag. The Esayas filter coffee has the tags `coffee`, `black`, `filter` and `fruity`, so a guest finds it at Coffee → Black → Filter → Fruity.

### Change the questions

Edit `data/menu/guide.json`:

- Each node is a question, and its options are the answers.
- If an answer has a `nextNodeId`, that question comes next.
- If it has none, the guest sees every drink whose tags include all of their answers.
- The counts and price ranges on each answer are worked out from the drinks, so they never go stale.

## Adding a language

1. Copy `public/data/locales/en` to, for example, `public/data/locales/nl`.
2. Translate the values. Keep the keys and the `{placeholders}`.
3. Add the language to `languages` in `config/app.json`:
   ```json
   { "code": "nl", "label": "Nederlands", "locale": "nl-NL", "direction": "ltr" }
   ```
4. Run `npm test`. It checks the new language has every text, placeholder and glossary entry English has.

What you get after that:

- The welcome screen shows a language switch once the café offers two languages.
- A QR link with `&lang=nl` opens the guide in Dutch.
- Prices and numbers follow the `locale`.
- Plurals use the forms the language needs, such as `one` and `other` in Dutch, and `zero` to `many` in Arabic.
- For a right-to-left language, set `"direction": "rtl"` and the layout mirrors.

## QR codes

Each table's code links to the app with its table number, for example `https://your-host/?table=7`. The table appears in the top bar and in the order message. The parameter names (`table`, `lang`) are set in `config/app.json`.

## Look and feel

| What | Where |
|---|---|
| Colours, fonts, corner radii | `src/views/styles/tokens.css` |
| Flavour colours the data names as `tone` (`nutty`, `fruity` and so on) | `src/views/styles/tones.css` |
| Icons the data names as `icon` | `src/views/components/iconShapes.tsx` |

The fonts (Bricolage Grotesque and Inter) are bundled with the app, so no guest data goes to a font service.

All words come from the language files, with two exceptions:

- The message shown when the files cannot load at all, in `src/views/fallbackText.ts`. At that point there is no language file to read.
- The browser tab title in `index.html`, shown while the app starts.

## Tests

| File | Checks |
|---|---|
| `tests/navigation.test.ts` | Addresses, the way back step by step, and the answer chips |
| `tests/guide.test.ts` | Questions, counts, price ranges, drink lists and wrong answers |
| `tests/order.test.ts` | The order sentence, the message with and without a table, and "what's inside" |
| `tests/prices.test.ts`, `tests/translator.test.ts`, `tests/session.test.ts` | Formatting, plurals, placeholders, and table and language from the address |
| `tests/data.test.ts` | The real files in `public/`, across files and languages |
| `tests/architecture.test.ts` | The layer rules |

## Not in this version

- Food. "Something to eat" from the design is not built, because there is no food menu data yet.
- Sending orders. The order screen is a summary to show the barista, as in the design.
