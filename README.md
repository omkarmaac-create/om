# Meetly

Meetly is a responsive, static office-meetings dashboard demo. It includes a meeting overview, attendee and availability panels, and interactive join, schedule, and new-meeting dialogs.

## Run locally

Open `index.html` in a browser, or serve this folder with a static web server. The only external asset is the DM Sans font from Google Fonts; the app has no package dependencies.

## Publish with GitHub Pages

The GitHub Actions workflow in `.github/workflows/pages.yml` deploys the repository root whenever a commit is pushed to `main`, or when manually started from the Actions tab. In the repository's **Settings → Pages**, set **Build and deployment → Source** to **GitHub Actions**. When the deployment workflow succeeds, the site is available at [https://omkarmaac-create.github.io/om/](https://omkarmaac-create.github.io/om/).

## Demo scope

This is a front-end prototype. Meeting lists, availability, scheduling, and joining are illustrative UI interactions; real video calls, user accounts, calendar sync, and persistent meeting data require backend services.
