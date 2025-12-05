# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

## npm i json-server

```jsx
- `npm i json-server`
- `npx json-server --port 8000 --watch database/db.json`
- `npx json-server -p 8000 -w database/db.json`
```

# react helmet package for page title
# used memu() for not rendering a component
# useCallBack() Hook

```jsx
  
  const handleCount = useCallback(() => {
    setCount(count + 1);
  }, [count]);

```