# Trello Clone (React + Vite)

This is a Trello-like task management application built using React and Vite.  
The project focuses on clean code practices, reusable component design, and a scalable frontend structure.

---

## Features

- Create and delete boards  
- Create lists within a board  
- Add and delete cards inside lists  
- Add checklists and checklist items inside cards  
- Mark checklist items as complete or incomplete  
- Environment-based API configuration  


---

## Project Structure

```
src/
├── api/              # API integrations
├── components/       # Reusable UI components
├── assets/           # Static assets
├── config.js         # Environment configuration
├── pages/            # Application pages
└── main.jsx          # Entry point
```

---

## Setup

### 1. Clone the repository

```
git clone <repository-url>
cd trello-clone
```

### 2. Install dependencies

```
npm install
```

### 3. Configure environment variables

Create a `.env` file in the root directory:

```
VITE_BASE_URL=https://api.trello.com/1
VITE_API_KEY=your_api_key
VITE_TOKEN=your_token
```

### 4. Run the application

```
npm run dev
```

---

## Environment Variables

| Variable        | Description            |
|----------------|------------------------|
| VITE_BASE_URL  | Trello API base URL    |
| VITE_API_KEY   | API key                |
| VITE_TOKEN     | API token              |

---

## Tech Stack

- React  
- Vite  
- Ant Design  
- Axios  

---

## Notes

This project emphasizes maintainable code structure, separation of concerns, and readability.  
Components are designed to be reusable, and logic is written explicitly to improve clarity and consistency.

---

## Author

Aviral Kesari