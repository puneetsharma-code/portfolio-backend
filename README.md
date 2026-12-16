# Portfolio (MERN)

## Run the backend

In `portfolio-server`, copy `.env.example` to `.env` and set `MONGO_URL` (or
`MONGO_URI`), `JWT_SECRET`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD`. Generate a
JWT secret locally with:

```sh
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

Then run:

```sh
npm install
npm run seed   # creates the admin user
npm run dev    # http://localhost:5000
```

Keep `.env` private and never commit real credentials.

## Run the frontend

In `portfolio-client`, copy `.env.example` to `.env`, then run:

```sh
npm install
npm run dev    # http://localhost:5173
```

Sign in at `/admin/login`, fill "Portfolio info", then add skills, experience,
projects, and education.
