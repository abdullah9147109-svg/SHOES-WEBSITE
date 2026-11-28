# ShoeHub

12 pages: home, shop, men, women, new, sale, product, cart, contact, blog, post, info.

## Preview
Open `public/index.html` (VS Code: right-click, Open with Live Server), or run `python -m http.server 8000 --directory public`.

## Server (Node.js, Express, MongoDB)
`npm install`, copy `.env.example` to `.env`, `npm start`, open http://localhost:3000.
Products: `data/products.json` (`/api/products`). Orders: `/api/orders`. Messages: `/api/contact`.

## Photos
Put images in `public/media/` and list them in `public/js/media.js`.
