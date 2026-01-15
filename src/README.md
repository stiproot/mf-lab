# D3 Module Federation

A Module Federation project demonstrating D3.js visualization sharing between a remote Express API and a host web application.

## Project Structure

- **remote**: Node Express API that exposes D3 visualization functions via Module Federation
- **host**: Web application that consumes the remote D3 functions

## Getting Started

### Install Dependencies

```bash
npm run install:all
```

### Development

Start the remote server (runs on port 3001):
```bash
npm run dev:remote
```

Start the host application (runs on port 3000):
```bash
npm run dev:host
```

### Build

```bash
npm run build:remote
npm run build:host
```

## How It Works

The remote Express server exposes a D3 visualization module that can be dynamically loaded by the host application using Webpack Module Federation. The remote provides a function that takes a dataset and returns an SVG element that can be rendered in the host.
