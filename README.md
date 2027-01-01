# Sudoku

A Sudoku game in a single HTML file, with no libraries and nothing to install.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-663399?style=for-the-badge&logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

**[Play it here](https://edewemund.github.io/sudoku/)**

![A medium puzzle with a few pencil notes](docs/sudoku.jpg)

## What it does

- Makes a new easy, medium or hard puzzle each time, always with exactly one solution
- Shows clashing numbers in red
- Pencil notes that tidy themselves as you fill in numbers
- Undo for everything, including Solve and New puzzle
- Keeps your game when you close or reload the page
- Works on phones, with a keyboard, and in dark mode

## Keys

| Key | What it does |
| --- | --- |
| Arrows | Move around the board |
| 1 to 9 | Fill in a number |
| 0, Backspace or Delete | Erase |
| N | Turn notes on or off |
| Ctrl + Z | Undo |

## Run it yourself

Download `index.html` and open it in a browser.

To run the tests, use `node --test` (Node.js 20 or newer).

## How it makes a puzzle

It fills a whole board at random, then takes numbers away one at a time. After each one it checks that the puzzle still has only one solution, and puts the number back if it doesn't. Easy keeps 40 numbers, medium 32 and hard 26, or a couple more when no others can be removed.

The solver always tries the square with the fewest possible numbers first, so even hard puzzles take a few milliseconds.
