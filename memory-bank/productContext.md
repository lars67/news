# Product Context: xabnews Widget

## 1. Problem Solved

Websites and financial platforms often need to display timely and relevant news related to specific companies or stock symbols. Manually curating and embedding this content can be time-consuming and difficult to keep up-to-date.

The `xabnews` widget aims to solve this by providing an easy-to-integrate, configurable component that automatically fetches and displays relevant news from a reliable source (IEX Cloud).

## 2. How It Works

1.  **Integration:** A host website includes the widget's script (`widget.js`) and initializes it using `createSoftCapitalWidget("News", elementId, options)`. See `memory-bank/embeddingGuide.md` for a simple step-by-step guide.
2.  **Configuration:** The host provides options (as the third argument to `createSoftCapitalWidget`), including at least a stock symbol (e.g., `AAPL`), desired view (`panel` or `grid`), and potentially custom styling overrides. The visual builder (`npm run start-tester`) can help generate the options object.
3.  **Data Fetching:** The widget uses the provided symbol to query the IEX Cloud API for company details and associated news articles.
4.  **Rendering:** Based on the configuration options and fetched data, the widget renders the news within the specified HTML element (`elm`) using React components. It handles loading states while data is being fetched.
5.  **Authorization:** An `IsAllowed` component suggests potential checks to ensure the user/host is permitted to access the data or feature.

## 3. User Experience Goals

*   **Seamless Integration:** The widget should be simple for developers to embed and configure on their pages.
*   **Relevant Information:** Users viewing the host page should see timely and pertinent news related to the configured stock symbol.
*   **Clear Presentation:** News should be displayed cleanly and legibly in the chosen format (panel or grid).
*   **Customizable:** Developers should have sufficient options to tailor the widget's appearance and behavior to fit their site's context.
*   **Performant:** The widget should load efficiently and display loading indicators appropriately.