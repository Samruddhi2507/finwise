# FinWise frontend

React, Vite, TypeScript, Tailwind CSS, React Router, Lucide and Recharts foundations for FinWise.

## Start locally

```bash
npm.cmd install
npm.cmd run dev
```

`npm.cmd install` installs the dependencies in `package.json`. `npm.cmd run dev` starts Vite's local development server. Use `npm.cmd run build` to type-check and produce a production bundle.

## Routes

- `/` — FinWise landing page
- `/login` — Login form preview (authentication is not connected)
- `/register` — Registration form preview (account creation is not connected)
- `/design-system` — A1 shared component gallery

The login and registration forms validate input in the browser only. They do not send or save credentials. Backend and authentication integration are intentionally staged for a later feature.
