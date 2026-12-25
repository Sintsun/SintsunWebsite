# Steven Tang's portfolio

The source of [sintsun.github.io/SintsunWebsite](https://sintsun.github.io/SintsunWebsite/), a one-page portfolio in Traditional Chinese and English. The page is laid out around Connect Four, and the board at the top is a real game you can play against the computer.

[![The home page, with a playable Connect Four board on the right](docs/images/home.webp)](https://sintsun.github.io/SintsunWebsite/)

## What's on the page

| Section | What it does |
| --- | --- |
| Hero | Introduction and the game. It opens on a puzzle where red wins in one move, then "New game" starts from an empty board |
| Projects | Ten projects in three groups. On wide screens a round viewer beside the list drops in the picture of the project you are reading, pointing at, or tabbing to |
| Stack | Seven columns of tools, stacked like discs |
| About | Short biography and two AWS certifications with Credly links |
| Contact | Email, LinkedIn, GitHub, and Instagram |

![The project list, with the round viewer showing the selected project](docs/images/projects.webp)

## How it fits together

```mermaid
flowchart TD
  html["src/index.html"] --> main["main.jsx"]
  main --> app["App.jsx<br/>sections, language switch, project viewer"]
  app --> board["Board.jsx<br/>SVG board, turns, animation"]
  board --> game["game.js<br/>rules and computer player"]
  app --> content["content.js<br/>all text, links, projects, stack"]
  app --> icons["icons.js<br/>brand marks"]
  css["styles.css"] --> main
  public["public/images"] --> build
  main --> build["vite build"]
  build -->|"index.html, assets/, images/"| root["Repository root"]
  root --> pages["GitHub Pages<br/>main branch"]
```

It is a static site: React 19 and Vite, plain CSS, no backend. The chosen language is kept in `localStorage` under `sintsun-language`; the default is Traditional Chinese.

## Run it locally

You need Node.js and npm.

```bash
npm install
npm run dev
```

Vite prints the local address, normally `http://localhost:5173`.

## Publish a change

GitHub Pages serves the repository root of the `main` branch, so the built files are committed along with the source.

```bash
npm run build
git add -A
git commit -m "Describe the change"
git push
```

Edit `src/index.html`, not the `index.html` in the root, which the build overwrites. Vite warns that the output folder and `public/` are not separate; that is expected with this layout. Each build adds newly named files to `assets/` and leaves the old ones, so you can delete any that the root `index.html` no longer mentions.

## Common edits

| To change | Edit |
| --- | --- |
| Any wording, in either language | `copy` in `src/content.js` |
| Projects | `groups` in `src/content.js`, with a square image in `public/images/projects/` |
| Tools in the stack | `stack` in `src/content.js`; a new tool also needs its icon path in `src/icons.js` |
| Certifications | `certificates` in `src/content.js` |
| Colours and type | the variables at the top of `src/styles.css` |
| How hard the computer plays | `DEPTH` in `src/game.js` |

## The computer player

`game.js` stores the board as 42 numbers and has no dependency on React. On its turn the computer runs a negamax search with alpha-beta pruning, five moves deep, trying the centre columns first.

```mermaid
flowchart LR
  move["Visitor drops a disc"] --> check{"Won or full?"}
  check -->|"yes"| done["Show the result<br/>and ring the four discs"]
  check -->|"no"| search["Search five moves ahead"]
  search --> score["Score positions the search<br/>could not finish"]
  score --> reply["Drop the best disc"]
  reply --> check2{"Won or full?"}
  check2 -->|"yes"| done
  check2 -->|"no"| move
```

When the search reaches its limit it scores each possible line of four that only one side occupies: 1 point for one disc, 6 for two, and 30 for three. A finished win always outranks those scores, and a quicker win outranks a slower one.

## Accessibility

- Each board column is a button with a spoken label, so the game works from the keyboard, and the result is announced to screen readers.
- Animations are switched off when the system asks for reduced motion.
- The page is laid out for phones, tablets, and desktops.

## Project structure

```
SintsunWebsite/
├── src/              Source: components, text, game logic, styles
├── public/images/    Images copied into the build
├── docs/images/      Screenshots for this README
├── index.html        Built page, served by GitHub Pages
├── assets/, images/  Built files
├── workflows/        n8n workflow export for the job-search project
└── vite.config.js    Builds from src/ into the repository root
```

Brand marks come from [Simple Icons](https://simpleicons.org).
