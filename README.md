# GOMYCODE Axios User List Checkpoint

A simple React + Vite project that fetches users from JSONPlaceholder using Axios.

## Run in VS Code

```powershell
npm install
npm run dev
```

Open the local address printed by Vite (usually http://localhost:5173).

## Files

- `src/App.jsx` - main page.
- `src/UserList.jsx` - Axios GET in `useEffect`, `useState` variables, loading/error handling, filtering and click-to-expand details.
- `src/style.css` - page styling.

## Requirements

- Axios GET from `https://jsonplaceholder.typicode.com/users`
- React `useEffect` and `useState`
- `listOfUsers`, `loading`, and `error` states
- Loading message and error message
- User name, email, and company name
- Name search field
- Click a user card to reveal address, phone, and website

Requires internet access to fetch the API data.

## GitHub

`node_modules/` and `dist/` are ignored using `.gitignore`.
