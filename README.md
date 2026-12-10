# Sociq  

A simple seven-page social media analytics website for the SDP project. The colors are midnight navy (#101C2C), deep blue (#183B4E), electric teal (#20B8A5), warm off-white (#F4F6F3), and white (#FFFFFF).

## Open the website

1. Extract the ZIP and open the **Sociq** folder in VS Code.
2. Right-click **index.html** and select **Open with Live Server**. If the option is missing, install the **Live Server** extension in VS Code.
3. On the home page, click **Try the demo**, then **Continue with demo account**. You can also register with a sample email and password.

Use the same browser and Live Server address to log in again. The demo saves profiles and preferences in browser storage. Use a sample password.

## Try the main features

- Search for **AI** from **December 6 to 8, 2026** and choose **Instagram**.
- Open the matching topic. Choose a different chart metric, then click **View Digital Insights**.
- Go back to the dashboard and open a different trending topic to see different numbers.
- Open **Settings** to update the profile, password, or preferences and log out.

## Project files

- **HTML pages** contain headings, links, forms, and the seven page layouts.
- **styles.css** sets the colors and uses basic Flexbox, CSS Grid, and media queries.
- **data.js** contains six sample topics. **app.js** uses functions, loops, DOM updates, and events to filter the data and connect the pages.
- **account.js** saves the demo profile in the browser. **reports.js** fills in the report pages. **charts.js** uses the bundled Chart.js file from the brief.

All social posts and analytics figures are fictional. If the project later uses an API, the topic IDs and the topic, trending, and search functions in **data.js** provide a starting point.
