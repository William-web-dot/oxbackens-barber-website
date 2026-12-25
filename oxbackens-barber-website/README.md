# Oxbackens Barber — website demo

A responsive Swedish barber-shop website with a frontend-only appointment booking preview.

## Run locally

No build tools or package installation are needed.

1. Extract the project folder.
2. Open `index.html` in a modern browser.
3. For a local development server, open a terminal in the project folder and run:
   ```bash
   python -m http.server 8000
   ```
4. Visit `http://localhost:8000`.

## Project structure

```text
oxbackens-barber-website/
├── index.html
├── README.md
├── css/
│   └── styles.css
├── js/
│   └── app.js
└── assets/
    └── (add approved salon photos and logo files here)
```

## Included in this demo

- Responsive desktop and mobile layouts.
- Swedish content and the service names/prices transcribed from the supplied price-list photo.
- Opening hours transcribed from the sign:
  - Monday–Friday: 10:00–19:00
  - Saturday–Sunday: 11:00–18:00
- 30-minute time-slot selection.
- Customer details and a booking preview.

## Important: demo only

The booking form does not create a real reservation, check availability against a server, send messages, or process payment. The displayed times are sample slots and are not live availability. Before publishing, connect a backend/API that:
- checks and reserves available slots atomically;
- stores customer bookings securely;
- sends booking confirmations and cancellation details;
- integrates Swish through a server-side payment provider flow (never expose secret API keys in frontend JavaScript).

Confirm the actual booking duration for each treatment with the salon owner. The current demo shows every service as a 30-minute appointment as requested.

## Business details used

- Brand shown on the sign: Oxbackens Barber
- Address supplied: Stora Gatan 86, 724 60 Västerås
- Phone: 076-422 46 77
