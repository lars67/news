# Active Context: Getting Started (2025-04-10)

## Current Focus

*   Get the `xabnews` widget running in the local development environment.

## Recent Changes

*   Initialized Memory Bank (created core files: `projectbrief.md`, `productContext.md`, `activeContext.md`, `systemPatterns.md`, `techContext.md`, `progress.md`).
*   Attempted `npm run start`, failed due to Windows incompatibility with script's environment variable setting.
*   Installed `cross-env` to handle environment variables cross-platform.
*   Attempted `npm install --save-dev cross-env`, failed due to `node-sass` build issues (Python dependency).
*   Uninstalled `node-sass`.
*   Installed `sass` (Dart Sass) as a replacement for `node-sass`.
*   Updated `package.json` scripts to use `cross-env` and specify `PORT=3006`.
*   Attempted `npm run start`, failed with OpenSSL `ERR_OSSL_EVP_UNSUPPORTED` error (Node.js v18+ issue).
*   Updated `package.json` start script again to include `NODE_OPTIONS=--openssl-legacy-provider`.
*   Successfully started the development server using `npm run start` (running on port 3006).
*   Changed the default development symbol in `src/index.js` from "AAPL" to "MSFT" as requested.
*   Fixed ESLint warnings in `PanelItem.js`, `useIEXEventSource.js`, and `GridItem.js`.

## Next Steps

1.  ~~Verify widget functionality with the new default symbol (MSFT).~~ (Verified by running `npm start` and adding AAPL widget).
2.  ~~Add a second widget instance for 'AAPL' to the development page (`public/index.html`, `src/index.js`).~~ (Completed 2025-04-12, but superseded by running the tester)
3.  Investigate `IsAllowed` component and tester variants if needed. (Partially addressed by running the tester)
4.  Successfully ran the visual builder/tester interface using `npm run start-tester` after fixing OpenSSL issue in `package.json`. (2025-04-12)
5.  Current focus is now on using the visual builder interface at `http://localhost:3000`.
## Open Questions/Decisions

*   Will the switch from `node-sass` to `sass` require any code changes in `.scss` files or webpack configuration? (To be investigated if startup fails or styling issues appear).

## Analysis (2025-04-12)

*   **Widget Embedding:** Analyzed the build output example (`C:\Temp\builder\builder-news`) and the project source (`src/index.js`, `public/indexEmbedNewsTester.html`).
    *   Confirmed that production builds (`npm run build`) expose a global function `window.scNews(element, options)`.
    *   This function is the intended method for embedding the widget on external sites. It uses `ReactDOM.render` to inject the `<App>` component into the specified `element` with the given `options`.
    *   Development mode (`npm run start`) directly renders the app into `#widget-news` in `public/index.html`.
    *   The `indexEmbedNewsTester.html` shows asset loading but not the `window.scNews` initialization call.