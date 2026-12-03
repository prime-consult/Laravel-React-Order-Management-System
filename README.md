# OrderHub

[![Laravel](https://img.shields.io/badge/Laravel-8.x-red.svg)](https://laravel.com)
[![React](https://img.shields.io/badge/React-17.x-61dafb.svg)](https://reactjs.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

**OrderHub** by [PrimeConsult](https://github.com/prime-consult) is a full-stack e-commerce and order management showcase: product catalog, shopping cart, authenticated checkout, order tracking, and an admin dashboard with analytics.

## Features

- **Storefront** — Browse products by category/brand, product detail pages, cart, and checkout
- **Orders API** — Create orders from cart line items with server-side pricing validation
- **My Orders** — Authenticated customers view order history and status
- **Admin dashboard** — Product CRUD, order management, status updates, and live stats
- **Auth** — Laravel Sanctum (SPA token + CSRF); registration always creates `user` role
- **Seed data** — Demo admin, demo customer, and sample computer catalog items

## Tech stack

| Layer | Technology |
|--------|------------|
| Backend | Laravel 8, Sanctum, MySQL |
| Frontend | React 17, Redux Toolkit, React Router, Tailwind CSS |
| Charts | Chart.js (admin dashboard) |

## Project structure

```
├── client/          # React SPA
├── server/          # Laravel API
└── computers/       # Optional local image pool (not required for seeded products)
```

## Prerequisites

- PHP 8.x, [Composer](https://getcomposer.org)
- MySQL (e.g. via XAMPP)
- Node.js 16+ and npm

## Clone

```bash
git clone https://github.com/prime-consult/Laravel-React-Order-Management-System.git
cd Laravel-React-Order-Management-System
```

## Setup

### 1. Backend (`server/`)

```bash
cd server
cp .env.example .env
composer install
php artisan key:generate
```

Configure MySQL in `.env`:

```env
APP_NAME=OrderHub
APP_URL=http://localhost:8000
DB_DATABASE=orderhub
DB_USERNAME=root
DB_PASSWORD=
```

```bash
php artisan migrate
php artisan db:seed
php artisan storage:link
php artisan serve
```

API base: `http://localhost:8000`

### 2. Frontend (`client/`)

```bash
cd client
cp .env.example .env
npm install
npm start
```

Optional `.env`:

```env
REACT_APP_API_URL=http://localhost:8000
```

App: [http://localhost:3000](http://localhost:3000)

## Demo credentials

| Role  | Email                 | Password  |
|-------|------------------------|-----------|
| Admin | `admin@orderhub.test`  | `Admin123` |
| User  | `user@orderhub.test`   | `User123`  |

Password rules on register: min 5 chars, upper + lower + digit.

## Testing the order flow

1. Log in as **user@orderhub.test** / **User123**
2. Open **Products**, add items to cart, go to **Cart**
3. Open **Checkout**, optionally add shipping address / notes, click **Place order**
4. Confirm success alert with order ID; cart should clear
5. Open **My Orders** to see the new order (`pending`)
6. Log in as **admin@orderhub.test** / **Admin123**
7. Open **Orders** in the admin sidebar; change status via dropdown
8. On **Dashboard**, verify product count, order count, pending count, and revenue

## API (orders)

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `POST` | `/api/orders` | User | Create order from `{ items: [{ product_id, quantity }], shipping_address?, notes? }` |
| `GET` | `/api/orders` | User/Admin | List own orders (user) or all orders (admin) |
| `GET` | `/api/orders/{id}` | User/Admin | Order detail |
| `PATCH` | `/api/orders/{id}/status` | Admin | Update `status` |

## Author

**PrimeConsult** — [github.com/prime-consult](https://github.com/prime-consult) · william.prime.talent@gmail.com

## License

MIT — see [LICENSE](LICENSE).