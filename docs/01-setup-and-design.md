# Step 1: Setup and design

## What it does

Sets up the project: a private Python install, a React page, a Flask API, and tests that run on GitHub for every push. The page is still empty. It asks the API if it is running and shows the answer, which proves the two halves can talk.

## New concepts

- **venv:** a private Python install for this project, so its packages don't clash with other projects.
- **requirements.txt:** the list of Python packages the project needs. `package.json` does the same job for the page.
- **Vite:** runs the page while I work, refreshes it when I save, and builds the final files.
- **React and TypeScript:** React builds the page from functions called components. TypeScript adds types, so mistakes show up before the code runs.
- **Flask and API:** Flask is a small Python web server. An API is the set of addresses the page can ask for data.
- **`/health`:** an address that only answers "I'm running".
- **Proxy:** the page runs on port 5173 and Flask on port 5000. While developing, Vite passes `/health` on to Flask, so the browser sees one site.
- **GitHub Actions:** GitHub runs `.github/workflows/tests.yml` on its own computer after every push and shows a green tick or a red cross.

## Files

| File | Job |
|---|---|
| `swashly/api.py` | The Flask app. For now it only has `/health` |
| `swashly/core/`, `swashly/checks/` | Empty packages for the later steps |
| `web/src/App.tsx` | The page: shows the title and whether the API answered |
| `web/src/lib/health.ts` | `checkHealth` asks `/health` and returns true or false, never an error |
| `web/src/main.tsx`, `web/index.html`, `web/src/index.css` | Start React and hold the page |
| `web/vite.config.ts` | Vite settings, including the proxy to Flask |
| `tests/test_api.py` | Checks that `/health` says ok |
| `web/src/lib/health.test.ts` | Checks `checkHealth` with a good reply, an error code, a bad reply and no server |
| `.github/workflows/tests.yml` | Runs pytest, Vitest and the page build on every push and pull request |
| `requirements.txt`, `pytest.ini` | Python packages, and a setting so tests can import `swashly` |

## How to test

First time only:

```
py -3.13 -m venv .venv
.venv\Scripts\python -m pip install -r requirements.txt
cd web
npm install
```

Run the app in two terminals:

```
.venv\Scripts\python -m flask --app swashly.api run --port 5000 --debug
```

```
cd web
npm run dev
```

1. Open http://localhost:5173. The page says **API: connected**.
2. Stop Flask and refresh. The page says **API: not reachable**.
3. Start Flask again and refresh. It says **connected** again.

Run the automated tests:

```
.venv\Scripts\python -m pytest
cd web
npm test
```
