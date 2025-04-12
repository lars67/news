# Project Brief: xabnews Widget

## 1. Core Purpose

To provide a configurable and embeddable React component (widget) that displays news articles, likely focused on financial markets and specific stock symbols.

## 2. Key Goals

*   **Embeddable:** Function as a standalone widget that can be easily integrated into other web pages (`window.scNews`).
*   **Configurable:** Allow customization through options (e.g., stock symbol, display view, title, visual elements).
*   **Data-Driven:** Fetch and display relevant news data, primarily using the IEX Cloud API.
*   **User Experience:** Present news clearly in different formats (e.g., 'panel', 'grid').

## 3. Target Audience

Users of websites or platforms that need to display curated news content, potentially related to specific companies or financial instruments.

## 4. Scope

*   Fetch company information and news based on a stock symbol.
*   Render news content in specified layouts (panel, grid).
*   Allow basic customization of appearance and content via options.
*   Handle loading states.
*   Integrate with IEX Cloud API for data.
*   Include potential authorization/feature gating (`IsAllowed`).