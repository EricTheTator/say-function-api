# Assignment 07 — Function via Web Bridge

This project exposes a **GET** `/say` on a Node.js/Express web service (DigitalOcean) that forwards to a **Cloudflare Worker**.
The function returns: `"Eric Hedgepeth says <keyword>"`.

## Deployed Function
- Cloudflare Worker: `https://noisy-shape-876a.ehedgepe.workers.dev`

## Public Test URL
- Base: `http://138.68.251.63:3000`
- Test: `http://138.68.251.63:3000/say?keyword=hello`

**Expected response**



## Files in this repo
- `server.js` — Express bridge `/say` that forwards to the Worker
- `my-function.js` — the Cloudflare Worker source (for grading)
- `package.json` — scripts and deps

## How to run locally
```bash
npm install
npm start
curl "http://localhost:3000/say?keyword=hello"
