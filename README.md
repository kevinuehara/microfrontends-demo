# Microfrontends with Module Federation 2

A demonstration project showcasing microfrontend architecture using Module Federation, built with React, Rsbuild, and TypeScript.

## 📋 Overview

This project consists of three independent applications:
- **mfe-host**: The host application that consumes remote microfrontends (port 3000)
- **mfe-remote**: A remote microfrontend exposing a Button component (port 3001)
- **mfe-remote2**: Another remote microfrontend exposing a Button component (port 3002)

## 🏗️ Architecture

```
┌─────────────────┐
│   mfe-host      │ ← Consumes remote components
│   (Port 3000)   │
└────────┬────────┘
         │
         ├─────────────┬─────────────┐
         │             │             │
         ↓             ↓             ↓
    ┌─────────┐   ┌─────────┐   ┌─────────┐
    │ remote1 │   │ remote2 │   │ ...    │
    │ (3001)  │   │ (3002)  │   │         │
    └─────────┘   └─────────┘   └─────────┘
    Exposes       Exposes
    Button        Button
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- Yarn package manager

### Installation

1. Install dependencies for each application:

```bash
# Install host dependencies
cd mfe-host && yarn install

# Install remote dependencies
cd ../mfe-remote && yarn install

# Install remote2 dependencies
cd ../mfe-remote2 && yarn install
```

### Development

Run all three applications in separate terminals:

**Terminal 1 - Host Application:**
```bash
cd mfe-host
yarn dev
```
Visit: http://localhost:3000

**Terminal 2 - Remote Application:**
```bash
cd mfe-remote
yarn dev
```
Runs on: http://localhost:3001

**Terminal 3 - Remote2 Application:**
```bash
cd mfe-remote2
yarn dev
```
Runs on: http://localhost:3002

## 📦 Project Structure

```
├── mfe-host/           # Host application
│   ├── src/
│   │   ├── App.tsx    # Main app consuming remote Button
│   │   └── index.tsx  # Entry point
│   ├── rsbuild.config.ts
│   └── package.json
│
├── mfe-remote/         # Remote microfrontend 1
│   ├── src/
│   │   ├── components/
│   │   │   └── Button.tsx  # Exported Button component
│   │   ├── App.tsx
│   │   └── index.tsx
│   ├── rsbuild.config.ts
│   └── package.json
│
└── mfe-remote2/        # Remote microfrontend 2
    ├── src/
    │   ├── components/
    │   │   └── Button.tsx  # Exported Button component
    │   ├── App.tsx
    │   └── index.tsx
    ├── rsbuild.config.ts
    └── package.json
```

## 🛠️ Technology Stack

- **React**: 19.2.0 - UI framework
- **TypeScript**: 5.9.3 - Type safety
- **Rsbuild**: 1.5.14 - Build tool
- **Module Federation**: 0.21.1 - Microfrontend runtime
- **Biome**: 2.2.3 - Linting and formatting

## 📝 Available Scripts

Each application has the following scripts:

- `yarn dev`: Start development server
- `yarn build`: Build for production
- `yarn preview`: Preview production build
- `yarn check`: Run Biome linter
- `yarn format`: Format code with Biome

## 🎯 Features

### Module Federation Configuration

**Host (mfe-host):**
- Consumes `remote1` from `http://localhost:3001`
- Shares React and ReactDOM as singleton dependencies

**Remote (mfe-remote):**
- Exposes `./Button` component
- Runs on port 3001
- Federated as `remote1`

**Remote2 (mfe-remote2):**
- Exposes `./Button` component
- Runs on port 3002
- Federated as `remote2`

### Shared Dependencies

React and ReactDOM are shared as singletons across all applications to prevent duplicate bundle loading:
- Version: ^19.2.0
- Singleton: true
- Eager: true

## 🔧 Development Workflow

1. Start all three applications in parallel
2. The host application will dynamically load the Button component from remote1
3. Changes in remote applications hot-reload across the federation
4. Use the Module Federation DevTools for debugging

## 📚 Key Concepts

### Module Federation

This project demonstrates:
- **Remote Components**: Import and use components from different applications
- **Runtime Loading**: Remote modules are loaded at runtime, not build time
- **Shared Dependencies**: React is shared to prevent duplicate loads
- **Independent Development**: Each app can be developed and deployed independently

### TypeScript Support

All applications have TypeScript configured with:
- Compiled type definitions in `dist/@mf-types/`
- Type generation for remote modules
- Full IDE support for remote imports

## 🎨 Example Usage

The host application consumes a remote Button component:

```tsx
import { lazy, Suspense } from 'react';
const RemoteButton = lazy(() => import('remote1/Button'));

<RemoteButton label='Primary Button' theme='primary' />
```

## 🤝 Contributing

This is a demonstration project for microfrontend architecture. Feel free to extend it with additional remotes or features.

## 📄 License

MIT