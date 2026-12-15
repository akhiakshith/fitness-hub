# Fitness Hub — Interactive Workout Guide

[Live demo](https://fitness-hub-akhiakshiths-projects.vercel.app) · [Portfolio](https://akshith-portfolio-tau.vercel.app) · [Source code](https://github.com/akhiakshith/fitness-hub)

Fitness Hub is a browser-based fitness guide built with HTML, CSS and JavaScript. Visitors can explore male and female muscle maps, open targeted exercise guides, and use simple BMI and calorie calculators.

## Features
- Interactive male and female anatomy maps with clickable muscle regions.
- Separate exercise guides for chest, biceps, abs, thighs and calves.
- BMI and calorie-estimation pages.
- Nutrition and wellness content pages.
- A login/about interface mock-up; it does not provide real authentication or account storage.

## Technology
- HTML5, CSS3 and vanilla JavaScript.
- HTML image maps for anatomy navigation.
- Local image/video assets and Google Fonts.

## Key files
- `fitnesshub.html` — main anatomy-map landing page.
- `calorie.html` and `bmi.html` — fitness calculators.
- `F*.html` and `M*.html` — female and male exercise guides.
- `MostPreferred.html` and `Nutritional_Vid.html` — additional exercise/nutrition content.
- `Script1.js` and the CSS files — shared navigation and page styling.

## Run locally
No build step or package installation is required.

    git clone https://github.com/akhiakshith/fitness-hub.git
    cd fitness-hub
    python -m http.server 8000

Open http://localhost:8000/fitnesshub.html.

## Notes
BMI and calorie results are informational estimates, not medical advice. The login interface is a visual mock-up, and the project currently has no production authentication or user database.
