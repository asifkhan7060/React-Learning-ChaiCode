Router is a third party library that helps us to create multi-page
applications using React. It allows us to define different routes
for different components and navigate between them without
reloading the entire page.

To use Router in our React application, we need to install
the react-router-dom package using npm or yarn.

//npm install react-router-dom
or
//yarn add react-router-dom

//Once we have installed the package, we can import the necessary
//components from react-router-dom to set up our routes.

visit Router Website for installation & reference : https://reactrouter.com/en/main

Note :
Understand only header , user & github components ...other components have normal coding designing by Tailwindcss 
App.jsx is not used...becuz of using router
create layout component in src & understand it

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
