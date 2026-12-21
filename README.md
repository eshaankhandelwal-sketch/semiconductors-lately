# Semiconductors Lately

A static semiconductor learning and newsletter archive built with semantic HTML, CSS, and vanilla JavaScript.

The site is split into ten relative-link pages: Home, History, Modern Tech, India Roadmap, VLSI Log, Newsletter, Glossary, Supply Chain, Projects, and Resources.

## Preview locally

1. In VS Code, install Microsoft's **Live Preview** extension, open `index.html`, and choose **Live Preview: Show Preview**.
2. Alternatively, serve the repository root over HTTP. From the repository folder:

   ```powershell
   python -m http.server 8000
   ```

   Open `http://localhost:8000`. HTTP is required for `./data/*.json` files to load with `fetch`.

## Publish updates

1. Add or update the static files and issue data.
2. Commit and push changes to the `main` branch.
3. In the repository's **Settings → Pages**, select **GitHub Actions** as the source if it is not already configured.
4. The Pages workflow publishes `main` automatically. Open the workflow's deployment URL after it completes.

For an aspiring VLSI engineer, the useful habit is to make changes, preview locally, validate links and JSON, then publish small reviewed commits.
