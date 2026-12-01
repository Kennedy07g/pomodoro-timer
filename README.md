# Pomodoro Timer

A clean, lightweight Pomodoro timer built with plain HTML, CSS and JavaScript. No frameworks, no build step, just open `index.html`.

**Live demo:** https://kennedy07g.github.io/pomodoro-timer/

![Pomodoro Timer screenshot](screenshot.png)

## Features

- Three modes: Focus (25 min), Short break (5 min), Long break (15 min)
- Start, pause and reset controls
- Remaining time also shown in the browser tab title
- Alert when the time is up
- Responsive, works on phone and desktop

## Run it locally

```bash
git clone https://github.com/Kennedy07g/pomodoro-timer.git
cd pomodoro-timer
```

Then open `index.html` in any browser.

## Project structure

- `index.html` — page markup and timer layout
- `style.css` — styling for the card, mode tabs, countdown, and buttons
- `script.js` — countdown logic, mode switching, and tab title updates

## What I practiced

- Separating HTML, CSS, and JavaScript across files
- DOM selection and event handling
- `setInterval` / `clearInterval` for timing
- String formatting with `padStart`
- CSS Grid and Flexbox for layout

## Roadmap

- [ ] Sound when the timer ends
- [ ] Custom durations
- [ ] Session counter
- [ ] Light / dark theme toggle

## License

MIT
