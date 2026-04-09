# Task Manager Full Stack App

A simple, premium-looking Task Manager application built to demonstrate full-stack capabilities using modern web technologies. 

## Features
- **Core CRUD**: Create, Read, Update, and Delete tasks.
- **Data Persistence**: Data is persisted locally to a JSON file (`src/data/tasks.json`), meaning tasks survive server restarts.
- **UI/UX**: Beautiful, fully responsive UI built entirely with Vanilla CSS. Features include glassmorphism, modern dark mode, and smooth animations.
- **Filtering**: Easily filter tasks by "All", "Active", or "Completed".
- **State Management**: Robust loading and error states for a seamless user experience.

## Setup Instructions

1. **Install dependencies**:
   Ensure you have Node.js installed, then run:
   ```bash
   npm install
   ```

2. **Run the development server**:
   ```bash
   npm run dev
   ```

3. **Open the app**:
   Navigate to [http://localhost:3000](http://localhost:3000) in your browser.

## Architecture & Tech Stack
- **Frontend**: Built with **Next.js (App Router)** and **React**. State is managed natively, and components are fully responsive.
- **Backend**: **Next.js API Routes** (`/api/tasks`) handle all REST API endpoints (`GET`, `POST`, `PATCH`, `DELETE`).
- **Styling**: **Vanilla CSS** (`src/app/globals.css`). No UI libraries or frameworks (like Tailwind or Bootstrap) were used, in order to demonstrate strong foundational CSS skills.

## Assumptions & Trade-offs

As requested in the assignment, here are the core technical assumptions and trade-offs made during development:

1. **Next.js for Full Stack**: Instead of splitting the application into two separate repositories (e.g., a Vue frontend and an Express backend), **Next.js** was chosen to handle both frontend and backend in a unified structure. This reduces boilerplate, simplifies the setup process for the reviewer, and provides excellent developer experience.
2. **API Endpoint Paths**: The assignment specified endpoints like `GET /tasks`. Because this utilizes Next.js API Routes, the endpoints are naturally prefixed with `/api` (i.e., `GET /api/tasks`).
3. **Local File Persistence**: A real database (like PostgreSQL or MongoDB) was deemed unnecessary overhead for "simple" requirements. Instead, a local `tasks.json` file is utilized via the standard Node `fs` module to provide a lightweight, zero-configuration database that satisfies the data persistence bonus requirement without complicating the setup process for the reviewer.
4. **Vanilla CSS over Frameworks**: Custom CSS was chosen to ensure the UI design could be highly tailored, demonstrating direct competence with CSS properties, animations, and modern aesthetics (glassmorphism/dark mode) rather than relying on a pre-built component library.
