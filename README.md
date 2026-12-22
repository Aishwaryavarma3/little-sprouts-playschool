# Little Sprouts Playschool

A colourful, animated playschool website built with React and Vite.

## Run it
```bash
npm install
npm run dev      # open the address shown in the terminal
npm run build    # creates the dist folder
```

## Put it on GitHub Pages
1. Create a repository on GitHub and upload all these files (do not upload `node_modules`).
2. In the repository open Settings, then Pages, and set Source to **GitHub Actions**.
3. Push to the `main` branch. The workflow in `.github/workflows/deploy.yml` builds and publishes the site.

## Change the content
- School name, programmes, routine, safety points: `src/data.js` and `src/App.jsx`
- Address, phone and timings: the footer in `src/App.jsx`
- Colours: the variables at the top of `src/styles.css`
