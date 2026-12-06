# RAKSHA Website — rebuilt multi-page version

## Run on Windows / VS Code
1. Extract this ZIP.
2. Open the `RAKSHA-Website-Final` folder in VS Code.
3. Open Terminal → New Terminal.
4. Run `python -m http.server 5173`
5. Open `http://localhost:5173` in Chrome.

Keep the terminal running while viewing the website.

## Pages
- `index.html` — premium RAKSHA homepage
- `login.html` / `register.html` — separate authentication pages
- `new-models.html` — after login/register: New Models Added popup, then full-width riding video and seven model cards
- `product.html?id=essential` (or smart, pro, storm, velocity, shadow, xtreme) — individual product detail page and assembly animation
- `collection.html` — redirects to the new models page

## Original supplied assets
- Product/rider/road imagery extracted from the supplied RAKSHA pitch deck.
- `public/videos/raksha-ride.mp4` is the supplied 50-second RAKSHA riding/product video.
- `public/videos/helmet-assembly.mp4` is a short illustrative assembly transition made from the deck's exploded-view and assembled helmet images. It is not a real mechanical assembly recording.

## Product data
- RAKSHA Essential ₹5,999
- RAKSHA Smart ₹8,999
- RAKSHA Pro ₹12,999
These names and prices are from the supplied pitch deck. Four additional models are clearly marked as concept models; their descriptions are creative website concepts, not verified specifications.

## Authentication note
Login/register persistence is implemented in browser localStorage so the demo stays logged in across pages and refreshes until Logout is clicked. This is not secure production authentication and does not use a backend/database. Connect a proper authentication backend before real public customer use.
