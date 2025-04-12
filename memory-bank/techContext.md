# Technical Context: xabnews Widget

## 1. Core Technologies

*   **Frontend Framework:** React (v16.8.6)
*   **Language:** JavaScript (ES6+)
*   **Package Manager:** npm (used for install) / Yarn (`yarn.lock` present)
*   **Build Tool:** Webpack (managed via Create React App scripts)
*   **Styling:** Combination of:
    *   `styled-components` (v4.2.0)
    *   Standard CSS (`.css` files, `css-loader`)
    *   SCSS (`.scss` files, `sass`, `sass-loader`)
*   **API:** Data is fetched via a proxy server. The proxy URL is configured via the `REACT_APP_PROXY_URL` environment variable (defined in `.env` file) and read in `src/config.js`. The intended/tested URL is `https://top1.softcapital.com` (as of 2025-04-12). The fallback in `src/config.js` is `https://top.softcapital.com:5065`. While internal code references "IEX", the actual upstream data source used by the proxy is not determined by this frontend code.
*   **State Management:** Primarily React Hooks (`useState`, `useEffect`). No dedicated state management library (like Redux or Zustand) identified yet.

## 2. Development Environment

*   **Setup:** Based on Create React App (CRA).
*   **Key Scripts (`package.json`):**
    *   `npm start`: Runs the app in development mode with hot reloading.
    *   `npm run build`: Builds the app for production.
    *   `npm test`: Runs the test suite (Jest).
    *   Custom scripts (`start-tester`, `build-tester`, etc.) suggest variations for a testing/builder version.
*   **Requirements:** Node.js, npm (or Yarn).
*   **Cross-Platform Scripts:** Uses `cross-env` to ensure environment variables work on Windows/Linux/macOS.
*   **Development Server:** Runs on `http://localhost:3000` by default.

## 3. Dependencies

*   Managed via `package.json`.
*   Includes React core, CRA utilities (`react-scripts`), styling libraries (`sass`, `styled-components`), Webpack/Babel/ESLint toolchain, and various utility libraries (e.g., `lodash`, `moment`).
*   Development dependencies include `cross-env` and `sass`.
*   Specific dependencies related to IEX API interaction are likely within `src/services/iex/`.

## 4. Technical Constraints

*   Built upon Create React App, inheriting its structure and build configurations unless ejected (which hasn't happened according to `README.md`).
*   Relies on the availability and specific endpoints of the configured proxy server (via `REACT_APP_PROXY_URL`, intended to be `https://top1.softcapital.com`). The underlying data source dependency (e.g., IEX, Yahoo) is managed by the proxy.
*   Browser compatibility defined in `package.json` (`browserslist`).