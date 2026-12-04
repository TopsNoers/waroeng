# Waroeng Kita

A simple, installable PWA for browsing and managing a neighborhood shop's products. The interface is in Indonesian and uses large text, high-contrast prices, and large touch controls.

## Requirements

- Node.js 20.9 or newer
- MySQL 8 (or a compatible MySQL server)

## Run locally

1. Install packages: `npm install`
2. Create a MySQL database named `waroeng` (or choose another name).
3. Copy `.env.example` to `.env`. Set `DATABASE_URL` (for example `mysql://root:your-password@localhost:3306/waroeng`), `ADMIN_USERNAME`, a strong `ADMIN_PASSWORD`, and a randomly generated `JWT_SECRET` of at least 32 characters. Keep `.env` private and never commit real credentials.
4. Create the tables: `npm run db:push`
5. Add sample products (optional): `npm run db:seed`
6. Start the app: `npm run dev`, then open http://localhost:3000.

Open `/login` to sign in with `ADMIN_USERNAME` and `ADMIN_PASSWORD`. The protected `/admin` page lets you add, edit, and delete products. Admin sessions use an eight-hour, signed JWT in an HTTP-only, same-site cookie. Product write API routes verify the token and request origin. Without a working database the app shows sample data in preview mode; changes are intentionally not saved. Configure MySQL before managing real inventory.

## PWA

The web app manifest, theme color, and scalable app icon are configured. Deploy over HTTPS to enable installation on supported browsers. This starter does not cache product data or provide offline editing; product changes require a connection to the app and database.

## Build and checks

- `npm run lint` — TypeScript check
- `npm run build` — generate Prisma Client and build the Next.js app
- `npm start` — serve a production build

The public product list is at `/api/products` (GET); POST and `/api/products/[id]` (PUT, DELETE) require an admin session. Login/logout endpoints are `/api/auth/login` and `/api/auth/logout`. Amounts are integer Indonesian rupiah; each product also has category, unit, and stock. Use HTTPS in production; secure cookies are enabled automatically in production.