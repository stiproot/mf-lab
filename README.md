# Module Federation

## 1. What is the Module Federation Runtime?

- Webpack-generated JS runtime
- Embedded into the host and **every remote**
- Responsible for:
  - Loading remote containers
  - Resolving exposted modules
  - Negotiating shared dependencies
  - Enforcing singleton/version rules
  - Executing remote code safely

Can be thought of as a minit package manager + module loader running in the browser.

## 2. Core Runtime Primitives
