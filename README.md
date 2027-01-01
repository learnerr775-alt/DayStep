# Daystep

A personal focus timer and daily plan with placement exercises, a two-minute start, and weekly activity history. Built with HTML, CSS and JavaScript. No dependencies, API keys or build step.

## Run locally

From the extracted Daystep directory, run

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open http://127.0.0.1:8000 in your browser. Use the same address and browser profile each time.

## Keep it private

Create an empty private repository named Daystep on GitHub. From this directory, run the following after replacing YOUR_USERNAME with your GitHub username.

```sh
git init -b main
git add .
git commit -m "Import Daystep"
git remote add origin https://github.com/YOUR_USERNAME/Daystep.git
git push -u origin main
```

A private repository keeps the source private. This app has no login of its own. Use local hosting or an access-controlled host for private use. For static hosting, serve the repository root. The greeting and initials are personalized in app.js and index.html.

## Storage

Tasks and activity live in localStorage under daystep.v1. A new address, port or browser starts with separate data. This archive contains no personal activity history. Clearing browser site data removes saved progress.

## Source

The three application files match Daystep revision 2740e412eebfdf6098fc9bb7b79cbd84b1567612. They are placed at the repository root for portability. The ChatGPT Sites deployment configuration and Git history are omitted.
