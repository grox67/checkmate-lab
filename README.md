# CHECKMATE LAB ♟

A mobile-first, browser-based chess move viewer and analysis workbench. No backend and no build step.

## Run locally on a PC
1. Download this repository as a ZIP and extract it.
2. Open a terminal in the project folder.
3. Run `python -m http.server 8000` (or `npx serve .`).
4. Visit `http://localhost:8000`.

Do not open index.html directly: ES modules and workers require an HTTP server.

## Host with GitHub Pages
1. Open **Settings → Pages** in this repository.
2. Under Build and deployment, choose **Deploy from a branch**.
3. Select **main** and **/(root)**, then Save.
4. Wait for the Pages deployment and open the URL shown there.

## Host with Netlify
Import this GitHub repository in Netlify. Set build command to empty and publish directory to `.`.

## Features
- Interactive chessboard with legal move validation (chess.js).
- Load SAN/PGN text and PGN files.
- Stockfish WebAssembly engine integration in a dedicated Worker, with MultiPV candidates.
- Per-move review labels and icons, evaluation graph and accuracy estimates.
- Scoresheet OCR with editable detected text (Tesseract.js).
- Local game saving, PGN export, opening identification and mistake-practice summary.
- Dark interface with a light-theme toggle.

## Notes and limitations
- First load needs internet access for the pinned chess.js, Tesseract.js and Stockfish distribution.
- Stockfish engine files are loaded from jsDelivr; CDN availability and cross-origin worker support can vary. If engine startup fails, PGN viewing and board play still work.
- OCR is experimental; clear printed notation works better than handwriting. Always verify OCR output before loading it.
- The included opening recognizer is a small common-opening prefix list, not a complete opening database.
- Engine labels and accuracy are independent estimates, not Chess.com ratings or proprietary classifications. Brilliant detection is not yet reliably inferred from a single engine line.
- Deep analysis is CPU-intensive, especially on phones. Start with depth 12–16 on mobile and increase if the device remains responsive.
- Saved games use browser localStorage and remain on this device/browser only.

## Privacy
Games are processed in the browser. Engine, chess.js and OCR libraries are fetched from their public CDN URLs; no game database or user account is sent to a project backend.

## License
The project source is provided for personal learning and modification. Check the respective upstream licenses for third-party libraries and Stockfish binaries before redistributing bundled engine assets.
