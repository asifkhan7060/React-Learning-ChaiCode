Prop Drilling means passing data from a top parent component to a deeply nested child component through multiple middle components that don’t actually need that data.

We Use Context API or Redux to share data directly with the component that needs it (without passing through others).
This avoids prop drilling..

If your app needs…	
Theme switching, login user name, simple global data ---->	Use - Context API
If your app needs…
Cart system, authentication flow, API data, multiple updates from many places ----> Use - Redux + React-Redux

Note to revise : First go to UserContext.js 

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh
