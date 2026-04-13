// import { ModuleFederationConfig } from '@nx/module-federation';

// const config: ModuleFederationConfig = {
//   name: "list",
//   exposes: {
//     "./Module": "./src/app/ListPage"
//   },
//   shared: {
//     react: { singleton: true },
//     "react-dom": { singleton: true },
//     "@reduxjs/toolkit": { singleton: true },
//     "react-redux": { singleton: true }
//   }
// };

// import { ModuleFederationConfig } from '@nx/module-federation';

// const config: ModuleFederationConfig = {
//   name: 'list',
//   exposes: {
//     './Module': './src/app/ListPage',
//   }
// };

// export default config;


import { ModuleFederationConfig } from '@nx/module-federation';

const config: ModuleFederationConfig = {
  name: 'list',
  exposes: {
    './Module': './src/app/ListPage',
  },
};

export default config;

/**
 * Nx requires a default export of the config to allow correct resolution of the module federation graph.
 **/



// module.exports = {
//   name: "list",
//   exposes: {
//     "./Module": "./src/app/ListPage"
//   },
//   shared: {
//     react: { singleton: true },
//     "react-dom": { singleton: true },
//     "@reduxjs/toolkit": { singleton: true },
//     "react-redux": { singleton: true }
//   }
// };

