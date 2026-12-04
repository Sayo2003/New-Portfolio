# Digital Portfolio — Sayonil Daspoddar

Personal digital portfolio built with **React**, **TypeScript**, **Vite**, and **React Router**, designed in **Figma** and deployed live to **GitHub Pages**.

## Live Website

- **GitHub Pages URL**: `https://sayo2003.github.io/New-Portfolio/`
- **Repository**: `https://github.com/Sayo2003/New-Portfolio`

## Overview & Pages

This portfolio showcases my background, UI/UX and development work, multimedia case studies, and personal photography series:

- **Home (`/`)**: Hero introduction, personal overview, and smooth cross-route scrolling to the footer contact section.
- **About (`/about`)**: Personal background, interests, and profile details.
- **Photography (`/photography`)**: Photography series (`1. Formal Headshot`, `2. Aesthetic Shot`, `3. Passion Shot`) featuring camera settings, editing notes, original uncropped framing, and interactive thumbnails that open full edited `.jpg` images in a new tab.
- **Work (`/work`)**: Project archive and UI/UX Designer internship experience at ExpoysysDataLabs (including an underlined certificate link), linking to dedicated project pages:
  - **EasyPix (`/work/easypix`)**: 35mm film camera advertisement case study (`Click Into the Moment`), behind-the-scenes photos, analogue photo gallery, and embedded promotional video.
  - **Screenless (`/work/screenless`)**: Screen-time reduction application design case study.
  - **Table Tennis (`/work/table-tennis`)**: Study of motion animation project.
  - **DORA (`/work/dora`)**: Dish organization and rapid air-drying prototype case study.

## Architecture & Key Features

- **Figma-Led Visual Design**: Layout hierarchy, editorial typography (`Georgia`), and color palette planned in Figma before component implementation.
- **Modular Component Structure**: Separated into dedicated route components (`Home.tsx`, `About.tsx`, `PhotographyEssay.tsx`, `Work.tsx`, and individual project pages) with component-scoped CSS stylesheets.
- **GitHub Pages Subpath Routing**: Uses `HashRouter` from `react-router-dom` and Vite `BASE_URL` / relative asset paths so routes, images, and videos resolve reliably on GitHub Pages.
- **Multimedia & Interactivity**: Embedded compressed MP4 video playback, clickable high-resolution photography previews, and stateful smooth scrolling to `#contact`.

## Tech Stack

- **Frontend**: React, TypeScript, CSS3
- **Routing**: React Router (`HashRouter`)
- **Build & Tooling**: Vite, Oxlint, TypeScript (`tsc`)
- **Deployment**: GitHub & GitHub Pages (`npm run deploy` / GitHub Actions)

## Running Locally

1. Clone the repository:
   ```bash
   git clone [https://github.com/Sayo2003/https://github.com/Sayo2003/New-Portfolio.git
   cd New-Portfolio