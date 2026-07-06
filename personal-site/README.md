# Qiao Hanxue Personal Career Site

Static bilingual career site for job applications.

## Local Preview

Open `index.html` directly in a browser, or serve this folder with any static web server.

## Deploy With Vercel

1. Push this folder to a GitHub repository.
2. In Vercel, choose **Add New > Project**.
3. Import the GitHub repository.
4. Use these settings:
   - Framework Preset: Other
   - Root Directory: repository root
   - Build Command: leave empty
   - Output Directory: leave empty
5. Deploy.

## Notes

- The site is fully static and does not require a backend.
- Resume download files are stored in `assets/resumes/`.
- The language switch uses `localStorage`.
- `scripts/analytics.js` records local page counts by default and can send page views to a configured endpoint through `window.SITE_ANALYTICS_ENDPOINT`.
