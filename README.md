# Fun Facts

A small web app that shows surprising fun facts. Click a button to get a random fact, or add your own to the list.

**Live demo:** https://YOUR-USERNAME.github.io/fun-facts/

## Features

- Random fact button that fetches a fact from a public API
- Falls back to a built-in list of facts if the API is unavailable
- Form to add your own facts
- Live counter showing how many facts are in the list

## Built with

- HTML (page structure, lists, forms)
- CSS (layout and styling)
- JavaScript (arrays, loops, functions, events, `fetch` and `async/await`)

## How to run

1. Download or clone this repository.
2. Open `index.html` in your browser.

No installation needed. Keep `index.html`, `style.css` and `script.js` in the same folder.

## What I learned

- Connecting JavaScript to HTML with `document.getElementById`
- Storing data in an array and showing it with a loop
- Handling button clicks and form submissions with events
- Getting data from an API with `fetch`, and handling errors with `try...catch`

## Limitations

- Facts you add are lost when the page is refreshed, because they are not saved anywhere
- Facts from the API are only shown, not added to the list
- The random fact depends on a free public API, which may be slow or offline (the built-in list is used instead)
- Nothing stops you from adding the same fact twice
- Facts are not checked for accuracy, and there are no categories

## Ideas for improvement

- Save added facts in the browser so they stay after a refresh
- Add a "Clear all" button
- Add categories such as science, animals and history
