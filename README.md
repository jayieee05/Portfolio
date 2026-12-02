# Portfolio Website / ADV-103

A modern, responsive personal portfolio website built to introduce Jay Marc Torrefranca, showcase selected projects, and share areas of interest.

## About

This portfolio uses a clean black-and-white design with a profile section, personal introduction, project previews, and links to social profiles. 

## Features

- Responsive layout for desktop and mobile
- Monochrome styling
- Profile photo and personal introduction
- Project cards with previews
- Clickable link to the live Finesse Collection website
- Social links and in-page navigation

## Project Structure

- `index.html` — HTML entry point and page metadata
- `src/App.tsx` — React portfolio content and components
- `src/style.css` — Layout, responsive styles, and monochrome theme
- `src/main.tsx` — React application entry point
- `src/assets/profile.jpg` — Profile photo
- `src/assets/finesse-collection.png` — Finesse Collection project screenshot
- `public/` — Static assets such as the favicon

## Technologies

- React
- TypeScript
- Vite
- CSS

## Run Locally

Install [Node.js](https://nodejs.org/) and npm, then run these commands from the project directory:

```bash
npm install
npm run dev
```

Open the local URL printed in the terminal.

## Build

Create a production build:

```bash
npm run build
```

The generated site is placed in the `dist/` directory. To preview the production build locally, run:

```bash
npm run preview
```


