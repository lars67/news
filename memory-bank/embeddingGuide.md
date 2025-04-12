# How to Add the News Widget to Your Website (Simple Guide)

This guide explains how to add the SoftCapital News Widget to any web page.

## Overview

Adding the widget involves three main steps:
1.  **Make Space:** Tell the webpage *where* to put the widget.
2.  **Get the Code:** Tell the webpage how to *load* the widget's code.
3.  **Turn it On:** Tell the widget *what* news to show and *how* to look.

## Step 1: Make Space for the Widget

In your website's HTML code, find the spot where you want the news to appear. Add the following line of code there:

```html
<div id="my-news-widget"></div>
```

*   You can change `"my-news-widget"` to another unique name if you like, but remember it for Step 3.

## Step 2: Get the Widget's Code

Somewhere near the bottom of your HTML file, usually just before the closing `</body>` tag, add this line:

```html
<script src="https://softcapital.com/widget/widget.js"></script>
```

*   This line tells the browser to download the necessary code for the widget from SoftCapital's servers.

## Step 3: Turn On and Configure the Widget

Right after the line you added in Step 2, add another block of code like this:

```html
<script>
    // --- Start Configuration ---

    const widgetSettings = {
        "symbol": "AAPL",        // Stock symbols (comma-separated, e.g., "AAPL,MSFT")
        "view": "panel",         // How it looks ('panel' or 'grid')
        "showNews": "5",         // How many news items to show (Note: The server provides a maximum, likely 10. This setting lets you show fewer than the maximum.)
        "showImg": true,         // Show images? (true or false)
        "showTooltip": true,     // Show tooltips? (true or false)
        "id": "my-news-widget",  // IMPORTANT: Must match the ID from Step 1!
        "css": {                 // Optional: Advanced style changes
            "panel": {           // Styles for 'panel' view
                "title": "color:navy;",
                "itemTitle": ""
            },
            "grid": {            // Styles for 'grid' view
                 "title": "",
                 "itemTitle": ""
            }
        }
    };

    // --- End Configuration ---


    // This line turns the widget on with your settings
    createSoftCapitalWidget("News", widgetSettings.id, widgetSettings);
</script>
```

**How to Configure:**

*   **Find Settings:** Use the **News Widget Builder** tool (ask your technical contact for the link if you don't have it) to visually experiment with settings like `symbol`, `view`, `showNews`, etc.
*   **Copy Settings:** The builder tool has a "Result" tab that shows code. Copy the settings part (the part inside `{...}`) from the builder.
*   **Paste Settings:** Replace the example `widgetSettings` content above (between `// --- Start Configuration ---` and `// --- End Configuration ---`) with the settings you copied from the builder.
*   **Check the ID:** Make sure the `"id"` value inside your pasted settings exactly matches the `id` you used in the `<div>` tag from Step 1 (e.g., `"my-news-widget"`).

## Example (Putting it all together)

```html
<!DOCTYPE html>
<html>
<head>
    <title>My Page</title>
</head>
<body>

    <h1>Website Content</h1>
    <p>Here is some text...</p>

    <!-- Step 1: Make Space -->
    <div id="my-news-widget"></div>

    <p>More text...</p>


    <!-- Step 2: Get Code -->
    <script src="https://softcapital.com/widget/widget.js"></script>

    <!-- Step 3: Turn On -->
    <script>
        // --- Start Configuration ---
        const widgetSettings = { /* Paste your settings from the builder here */ };
        // --- End Configuration ---
        createSoftCapitalWidget("News", widgetSettings.id, widgetSettings);
    </script>

</body>
</html>
```

Save your HTML file and open it in a web browser. The news widget should appear where you placed the `<div>` tag, configured with the settings you provided.