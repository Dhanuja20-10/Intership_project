# CasaVista — Home Decoration Frontend (Final)

React 18 + raw CSS ecommerce-style frontend with:
- **Landing page = Login/Signup**
- **Continue as Guest** (guest mode) — checkout requires login/signup (popup + redirect)
- LocalStorage auth (signup saves, login validates)
- Dark mode toggle
- Realistic local decor images in `/public/images/`
- 12 sample products, product gallery, related items
- Filters & search (UI only), cart & totals (UI only)
- Newsletter & testimonials

## Run
```bash
npm install
npm start
```
Open http://localhost:3000

## Notes
- No backend; all auth stored in localStorage.
- Images are bundled locally for fast loading (no external requests).
