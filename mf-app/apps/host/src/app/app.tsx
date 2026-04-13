import * as React from 'react';
import NxWelcome from './nx-welcome';
import { Link, Route, Routes } from 'react-router-dom';

const Product = React.lazy(() => import('product/Module'));
const List = React.lazy(() => import('list/Module'));

export function App() {
  return (
    <React.Suspense fallback={null}>
      <ul>
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/product">Product</Link>
        </li>
        <li>
          <Link to="/list">List</Link>
        </li>
      </ul>
      <Routes>
        <Route path="/" element={<NxWelcome title="host" />} />
        <Route path="/product" element={<Product />} />
        <Route path="/list" element={<List />} />
      </Routes>
    </React.Suspense>
  );
}

export default App;
