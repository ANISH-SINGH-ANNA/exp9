# Experiment 09 — Authentication with Express and JWT
**Aim:** Understand password hashing and token-based authentication.

## Run
```bash
npm install
```
Set a long random `JWT_SECRET` environment variable, then run `npm start`. For local testing only, set `JWT_SECRET=replace-this-with-a-long-random-secret` in your terminal session. Never use that sample value in a deployed application.

## Routes
- `POST /register` JSON: `{"username":"student1","password":"a-long-demo-password"}`
- `POST /login` with the same fields; returns a signed token
- `GET /profile` with header `Authorization: Bearer <token>`

This is an educational in-memory demo, not production authentication. Use a database, rate limiting, HTTPS, input validation, secure secret management and account recovery for a real app.