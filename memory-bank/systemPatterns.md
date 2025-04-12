# System Patterns: xabnews Widget

## 1. Architecture Overview

The project follows a standard **Create React App (CRA)** structure. It's primarily a **frontend component/widget** designed for embedding into other applications.

## 2. Key Patterns & Components

*   **Widget Architecture:** The application is designed to be instantiated via a global function (`window.scNews`) in production, allowing embedding and configuration by a host page. In development, it renders directly into a predefined DOM element (`widget-news`).
*   **Component-Based UI:** Built using React, leveraging functional components and hooks (`useState`, `useEffect`).
*   **Configuration Object:** The widget's behavior and appearance are controlled via a JavaScript `options` object passed during initialization. Default options are provided in `src/index.js`.
*   **Data Fetching Hooks:** Custom hooks (`useIEXFetch`, `useIEXEventSource` in `src/services/iex/`) encapsulate the logic for fetching data via the configured proxy server (URL set by `REACT_APP_PROXY_URL` in `.env`, read via `src/config.js`, intended URL `https://top1.softcapital.com`). While named "IEX", they point to the configured proxy.
*   **Conditional Rendering:** The application displays a loading indicator (`src/assets/loading.gif`) while data is being fetched.
*   **Styling:** Uses `styled-components` for some elements (`Loading` in `App.js`) and potentially standard CSS/SCSS (presence of `.css` and `.scss` files, `css-loader`, `sass-loader`). CSS overrides can be passed via the `options` object.
*   **Higher-Order Component (HOC) / Wrapper:** The `IsAllowed` component wraps the main `App`, suggesting a pattern for handling authorization, feature flagging, or context provision related to the IEX service.
*   **Environment-Specific Logic:** `src/index.js` contains different logic for development (`process.env.NODE_ENV === 'development'`) versus production builds.
*   **Image Selection Logic (Panel/Grid Items):**
    *   The configured proxy server (`https://top1.softcapital.com`) provides an `image` URL field in the news data objects it returns.
    *   **Current Behavior (as of 2025-04-12):** Analysis of sample data shows the proxy is returning URLs that point directly to the fallback images hosted on `https://softcapital.com/widget/images/sectors/...`.
    *   If the `showImg` option is true, the frontend component (`PanelItem.js`/`GridItem.js`) receives this fallback URL in the `image` prop and displays it.
    *   The frontend's own fallback logic (`onError` handler calling `getDefImage`) is likely **not** being triggered because the URLs provided by the proxy are valid fallback image URLs.
    *   Therefore, the choice of image currently appears to be determined by the proxy server's configuration, not the frontend code's fallback mechanism.

## 3. Data Flow

1.  Host page initializes the widget with `options`.
2.  `src/index.js` renders the `AllowedApp` component.
3.  `AllowedApp` potentially performs checks via `IsAllowed`.
4.  `App.js` determines the `symbol` (from query params or options).
5.  `App.js` uses `useIEXFetch` to request company data for the `symbol`.
6.  The relevant hook (`useIEXFetch` for company data, `useIEXEventSource` for news) interacts with the configured proxy server (`https://top1.softcapital.com`) using the endpoint and query parameters.
7.  While data is loading, the relevant component (`App.js` or `Content`) shows a loading indicator.
8.  Once data arrives, `App.js` passes `symbol`, `company` data, and `options` to the `Content` component (`src/components/news/index.js`).
9.  `Content` component (and its children) render the news based on the received props and options. The number of articles received from the proxy appears to be limited (likely to 10), regardless of how many are available from the upstream source. The `showNews` option in the widget configuration further truncates this list if set to a lower number.