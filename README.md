# ShareBite — Community Food Donation Portal (Frontend)

A lightweight, responsive web frontend for connecting surplus food donors (households, kitchens, events, and local vendors) with volunteers distributing fresh meals to people in need. Built cleanly with **HTML5**, **CSS3**, and **Vanilla JavaScript (ES6+)** across three separate files with zero external runtime dependencies.

## Features

* **On-Demand Donation Form:** Clicking any **Donate Food** button (in the navbar, hero section, or footer) reveals the submission form, auto-fills the current local preparation time if blank, smooth-scrolls into view, and focuses the donor name input. Supports closing via the close button or the `Escape` key.
* **Prototype Hero Background Image:** Uses a full-bleed hero section with a dark gradient overlay for readable typography and binds the background image to `--hero-bg-image` in `style.css` so you can easily swap in your own community meal photograph.
* **Client-Side Validation:** Validates donor/organization name, contact phone digits, food category, serving quantity (`>= 1`), prepared timestamp, pickup cutoff time, pickup address, and food-safety confirmation, displaying inline error messages and smooth-scrolling to the first invalid field.
* **Live Pledge Feed & Counter:** Appends newly submitted pledges to the **Recent Donation Pledges** grid using safe DOM node creation (`document.createElement` and `textContent`) and increments the active pledge counter automatically.
* **Responsive Layout:** Adapts multi-column grids and navigation elements across desktop, tablet, and mobile viewports.

## Project Structure

food-donation-portal/
├── index.html   # Semantic page structure, accessible form controls, and pledge sections
├── style.css    # CSS variables (like --hero-bg-image), layout grids, states, and media queries
├── script.js    # Form toggle/focus helpers, validation logic, and dynamic pledge rendering
└── README.md    # Project documentation
