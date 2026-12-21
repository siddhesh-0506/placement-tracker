# Placement Application Tracker

A full-stack MERN app that helps students track job and internship applications in one place: company, role, status, deadlines, links and notes.

## Problem it solves
During placement season it is easy to lose track of which companies you applied to, which stage each application is at, and when deadlines fall. This app keeps everything in one searchable list.

## Features
- Add, view, edit and delete applications (full CRUD)
- Six statuses: Wishlist, Applied, Online Assessment, Interview, Offer, Rejected
- Filter by status and search by company or role
- Server-side validation with readable error messages shown in the form
- Loading, empty-list and server-unreachable states with a Retry button
- Delete confirmation

## Tech stack
- **MongoDB Atlas** with **Mongoose**
- **Express.js** and **Node.js** (REST API)
- **React** (Vite) with **Axios**
- Plain CSS, no UI libraries

## Architecture
```
client/ (React, Vite)
  src/api/applications.js        axios helpers and error-message parsing
  src/components/                ApplicationForm, ApplicationList, ApplicationCard, Filters
  src/App.jsx                    state, data loading, debounced search
server/ (Express)
  src/config/db.js               MongoDB connection
  src/models/Application.js      Mongoose schema and validation
  src/controllers/               CRUD logic
  src/routes/                    route definitions
  src/middleware/errorHandler.js maps errors to 400 / 404 / 500 JSON
  src/server.js                  app entry point
```

### API
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Health check |
| GET | `/api/applications?status=&search=` | List, newest first |
| POST | `/api/applications` | Create (201) |
| GET | `/api/applications/:id` | Get one |
| PUT | `/api/applications/:id` | Update (validators run) |
| DELETE | `/api/applications/:id` | Delete |

Errors use `{ "success": false, "message": "...", "details": [...] }`: 400 for validation or a malformed id, 404 for a missing record.

## Setup
Prerequisites: Node.js 18+, a free MongoDB Atlas cluster.

```bash
git clone https://github.com/siddhesh-0506/placement-tracker.git
cd placement-tracker

# backend
cd server
npm install
cp .env.example .env     # on Windows: copy .env.example .env
# edit .env and set MONGO_URI to your Atlas connection string
npm run dev              # runs on http://localhost:5000

# frontend (new terminal)
cd client
npm install
npm run dev              # runs on http://localhost:5173
```

`server/.env`:
```
PORT=5000
MONGO_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/placement-tracker?retryWrites=true&w=majority
```

## Screenshots

**Dashboard: add form, search, status filter and application cards**
![Dashboard](docs/dashboard.png)

**Filtering by status**
![Filter by status](docs/filter-status.png)

**Server-side validation errors shown in the form**
![Validation errors](docs/validation-errors.png)

**Empty state and required-field errors**
![Empty state](docs/empty-state.png)

**Delete confirmation**
![Delete confirmation](docs/delete-confirm.png)

Demo video: https://drive.google.com/file/d/1Wt4rIJNIqJ05G7Io5C0wMMD2t0kwBfN4/view?usp=drive_link

## AI development experience: Code0
I used the Code0 VS Code extension (OpenRouter, Auto free model) throughout development. What I asked for, what it produced, and what I checked myself:

1. **Mongoose model.** I gave it the field spec. The schema was correct, but it declared the link URL validator twice (once inline, once via `schema.path`). I read the file line by line, removed the duplicate, added `trim` to `location` and `link`, and added a custom message for invalid status.
2. **Backend scaffold** (db config, controller, routes, error handler, server). Code0 reported all files created, but the app did not run: `server.js` used wrong relative paths (`./src/routes/...` from inside `src`) and never connected to the database. I debugged the `MODULE_NOT_FOUND` error and fixed the paths and connection order myself.
3. **Debugging with an API test script.** I tested every endpoint by hand. Three requests returned a generic 500: a search containing `(` (unescaped regex), a malformed id and a missing id. I asked Code0 to diagnose them; that session ended without a fix, so I made the fixes: regex escaping, `CastError` returning 400, and 404 for missing records. I also confirmed `runValidators` is on for updates.
4. **React API helper and form.** Code0 generated `api/applications.js` and `ApplicationForm.jsx`, which show server validation messages. In the same run it also edited two server files I had not asked it to touch and broke the backend. I compared the changes with `git diff`, restored the verified versions with `git restore`, and continued.

I also used another AI assistant for debugging help and to draft some React components (list, card, filters, App wiring). I reviewed and tested all code and can explain it. 

Free-tier note: the model's daily request limit was hit during the frontend step, which is why part of the UI was written without Code0.

## What I verified independently
- All API endpoints with valid and invalid input, including bad ids and a regex-breaking search
- That `.env` is gitignored and no credentials are in the repository
- End-to-end UI flows: create, validation errors, edit with prefilled dates, filter, search, delete with confirmation, backend-down recovery

## Known limitations
- No authentication, so it is a single-user app
- No pagination, and no automated tests (testing was manual)
- CORS is open to all origins (fine for local development, restrict it for production)
- On networks that block DNS SRV lookups, `server.js` sets public DNS servers (`dns.setServers`) so the Atlas `mongodb+srv://` string resolves
