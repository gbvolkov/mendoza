# Mendoza Wine App

A static, mobile-first wine tasting and cellar prototype for the Mendoza region. The app simulates onboarding, account access, palate preferences, winery discovery, tasting booking, digital passes, tasting notes, cart updates, and purchase history.

## Features

- Screen-based mobile app flow built with plain HTML, CSS, and JavaScript.
- Splash, auth, registration, verification, palate setup, map, winery profile, checkout, confirmation, reservations, digital pass, journal, cart, and archive screens.
- Client-side navigation with a simple back stack.
- Basic required-field validation for sign-in and registration forms.
- Palate preference selection that enables the final CTA after three selections.
- Guest count and checkout total updates.
- Cart quantity, cart count, rating, favorite, and toast interactions.
- Responsive app shell capped at mobile width with full-width behavior on small screens.

## Tech Stack

- HTML
- CSS
- Vanilla JavaScript
- Google Fonts and Material Symbols

No build system or package install is required.

## Project Structure

```text
.
+-- index.html          # App markup and screen definitions
+-- styles.css          # Visual design, layout, responsive rules, animations
+-- app.js              # Navigation, state, form validation, and interactions
+-- assets/             # App imagery and texture assets
+-- screens/            # QA and reference screenshots
```

## Run Locally

Open `index.html` directly in a browser, or serve the folder with a local static server:

```powershell
python -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

The app uses Google-hosted fonts/icons, so an internet connection is needed for the intended typography and symbols.

## Development Notes

- Screens are declared in `index.html` as sections with `data-screen`.
- Navigation buttons use `data-nav="screenName"`.
- Back buttons use `data-back`.
- Interactive actions use `data-action`.
- Taste tags use `data-taste`.
- All runtime state is kept in memory in `app.js`; there is no backend or persistence.

## Current Limitations

- Authentication, registration, checkout, export, and payment flows are simulated.
- Reservation and wine data is static.
- Cart and booking state resets when the page reloads.
