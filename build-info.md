# This project is built using Vite.

Production build is the final output of the app after the compilation, bundling and optimization for perfomance.

It is stripped of development only features, debugging tools, minifes the files and optimizes assets.

## Production Build Details

Run this to build:

`yarn build`

## Outputs:

Minified assets in /dist

Code splitting & tree-shaking

Environment injection via .env.production

| `yarn dev` | Starts the Vite development server |

| `yarn build` | Runs TypeScript + Vite production build |

| `yarn preview` | Serves the built `/dist/` folder locally for preview |

### Changes Made During Spike Ticket

[Link Text](https://jiraeu.epam.com/browse/EPMPERSEP-81)

To resolve compilation and type errors, the store/ folder (containing Redux setup) was deleted. This removed broken references to AppDispatch, RootState, and other hooks. Redux can be reintroduced later using Redux Toolkit with proper type scaffolding if needed.

# Environment Variables (.env)

Environment variables allow configuration without hardcoding values into your app. Vite uses import.meta.env to inject them at build time. Env files usually host secret data like API keys and DB connection passwords , that must not be pushed remotely.

Common use cases:

- env

- VITE_APP_PORT=3000

- VITE_API_URL=https://api.example.com

#### Only variables prefixed with VITE\_ are exposed to the client.

We are also using a .env.example with placeholders which we can commit, it is not ignored in the gitignore.

To setup a way to send the actual data in the .env file , we must use some encrypted messaging system, we can discuss this together.
