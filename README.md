# Nodejs + HTML + EJS

Legacy storefront project built with Node.js, Express, EJS, and MongoDB.

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy the environment template and fill in local values:

   ```bash
   cp .env.example .env
   ```

   `JWT_SECRET` is required. SMTP values are only needed for password-reset email.
   The real `.env` file is intentionally ignored by git and must not be committed.

3. Start the app:

   ```bash
   npm start
   ```

The application listens on `SERVER_PORT` (default `3000`).

## Security note

Historical commits contained environment configuration and mail credentials. Anyone deploying or inheriting this project should rotate those credentials before reusing the service.
