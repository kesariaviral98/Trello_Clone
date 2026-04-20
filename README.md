# Trello React App

A Trello-style task management frontend built with React and Vite. The app integrates with the Trello API and includes board, list, card, and checklist flows in a clean component-based structure.

## Tech Stack

- React 19
- Vite
- React Router
- Ant Design
- Axios
- ESLint

## Features

- View and manage boards
- Open board details with nested lists and cards
- Add and remove cards
- Add checklists and checklist items
- Mark checklist items as completed
- Configure Trello API access with environment variables

## Branches

This project is organized across three branches:

- `main` - core React implementation
- `redux` - Redux-based state management version
- `ts` - TypeScript version

Current local branch names in this repository are `main`, `Redux-Implementation`, and `TypeScript`. If you want GitHub to use `redux` and `ts` exactly, push those branches with the renamed remote refs shown below.

## Project Structure

```text
src/
├── api/           Trello API helpers
├── assets/        Static images
├── components/    Reusable UI building blocks
├── constants/     Shared constants
├── pages/         Route-level screens
├── routes/        App routing
├── config.js      Environment configuration
├── App.jsx        Root app component
└── main.jsx       Entry point
```

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Create environment variables

Create a `.env` file in the project root:

```bash
VITE_BASE_URL=https://api.trello.com/1
VITE_API_KEY=your_api_key
VITE_TOKEN=your_token
```

### 3. Start the development server

```bash
npm run dev
```

### 4. Build for production

```bash
npm run build
```

## Available Scripts

- `npm run dev` - start the Vite dev server
- `npm run build` - create a production build
- `npm run preview` - preview the production build
- `npm run lint` - run ESLint

## GitHub Setup Without Affecting GitLab

Your current GitLab remote can stay as `origin`. Add GitHub as a second remote instead:

```bash
git remote add github git@github.com:<your-username>/<your-repo>.git
git remote -v
```

Push branches to GitHub:

```bash
git push -u github main
git push -u github Redux-Implementation:redux
git push -u github TypeScript:ts
```

Those commands keep GitLab unchanged and only create the GitHub copies of the branches you want.

## Author

Aviral Kesari
