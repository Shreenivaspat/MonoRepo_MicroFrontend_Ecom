// import * as React from 'react';
// import NxWelcome from './nx-welcome';
// import { Link, Route, Routes } from 'react-router-dom';

// const Product = React.lazy(() => import('product/Module'));
// const List = React.lazy(() => import('list/Module'));

// export function App() {
//   return (
//     <React.Suspense fallback={null}>
//       <ul>
//         <li>
//           <Link to="/">Home</Link>
//         </li>
//         <li>
//           <Link to="/product">Product</Link>
//         </li>
//         <li>
//           <Link to="/list">List</Link>
//         </li>
//       </ul>
//       <Routes>
//         <Route path="/" element={<NxWelcome title="host" />} />
//         <Route path="/product" element={<Product />} />
//         <Route path="/list" element={<List />} />
//       </Routes>
//     </React.Suspense>
//   );
// }

// export default App;


// import React, { Suspense } from "react";

// const Product = React.lazy(() => import("product/Module"));
// const List = React.lazy(() => import("list/Module"));

// export default function App() {
//   return (
//     <>
//       <h1 className="text-xl font-bold">MF App</h1>

//       <Suspense fallback="Loading...">
//         <Product />
//         <List />
//       </Suspense>
//     </>
//   );
// }

// import React, { Suspense } from "react";
// import { Provider } from "react-redux";
// import { store } from "@mf-app/shared";

// const Product = React.lazy(() => import("product/Module"));
// const List = React.lazy(() => import("list/Module"));

// export default function App() {
//   return (
//     <Provider store={store}>
//       <h1>MF App</h1>

//       <Suspense fallback="Loading...">
//         <List />
//         <Product />
//       </Suspense>
//     </Provider>
//   );
// }


import React, { Suspense } from "react";
import { Provider } from "react-redux";
import { store } from "@mf-app/shared";

const Product = React.lazy(() => import("product/Module"));
const List = React.lazy(() => import("list/Module"));

export default function App() {
  return (
    <Provider store={store}>
      <h1>MF App</h1>

      <Suspense fallback="Loading...">
        <List />
        <Product />
      </Suspense>
    </Provider>
  );
}

// import React, { Suspense } from "react";
// import { Provider } from "react-redux";
// import { store } from "@mf-app/shared";

// const Product = React.lazy(() => import("product/Module"));
// const List = React.lazy(() => import("list/Module"));

// export default function App() {
//   return (
//     <Provider store={store}>
//       <h1 className="text-xl font-bold">MF App</h1>

//       <Suspense fallback="Loading...">
//         <Product />
//         <List />
//       </Suspense>
//     </Provider>
//   );
// }