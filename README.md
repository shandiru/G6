# G6 Creations — Women's Fashion & Stitching Boutique

A full-stack MERN boutique lookbook, custom tailoring showcase, and single-admin studio dashboard built in plain JavaScript (`.js` / `.jsx`).

---

## 1. Project Structure

```
g6-creations/
  backend/    # Express, Mongoose, Multer, sharp, Helmet, Zod, JWT httpOnly cookies
  frontend/   # React (Vite), Tailwind CSS, React Router, Framer Motion, Axios
```

---

## 2. Requirements

- Node.js 20+ and npm
- A running MongoDB database (local `mongod` or a free MongoDB Atlas cluster)

---

## 3. Environment Setup (`.env`)

### Backend (`backend/.env`)

Copy `backend/.env.example` to `backend/.env` and replace every placeholder value. The server stops at startup if any required variable is missing.

| Variable | Description | Example |
| --- | --- | --- |
| `NODE_ENV` | `development` or `production` | `development` |
| `PORT` | Backend API port | `5000` |
| `MONGO_URI` | MongoDB connection string | `mongodb://127.0.0.1:27017/g6_creations` |
| `JWT_SECRET` | Random secret (minimum 32 characters) | Generate with `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"` |
| `CLIENT_URL` | Exact frontend URL allowed by CORS | `http://localhost:5173` |
| `ADMIN_EMAIL` | Single admin sign-in email | `owner@yourboutique.com` |
| `ADMIN_PASSWORD` | Initial admin password (8+ chars) | Choose a strong password |

### Frontend (`frontend/.env`)

Copy `frontend/.env.example` to `frontend/.env`:

| Variable | Description | Example |
| --- | --- | --- |
| `VITE_API_URL` | Backend base URL | `http://localhost:5000` |
| `VITE_WHATSAPP_NUMBER` | Country code + digits only (no `+` or spaces) | `919876543210` |

---

## 4. Install Dependencies & Seed Admin + Sample Data

### Step 1: Install packages

```bash
cd backend && npm install
cd ../frontend && npm install
```

### Step 2: Create the single Admin account

```bash
cd backend
npm run seed:admin
```

Only **one** admin account is allowed. Running `seed:admin` again will skip creation if an admin already exists.

### Step 3: Seed clearly labelled sample services, projects, and reviews (optional)

```bash
cd backend
npm run seed:data
```

Replace the sample copy, address, phone number, logo (`frontend/src/components/G6Logo.jsx`), and sample photos (`frontend/src/assets/samples/`) with your own boutique photography, or edit/delete sample entries directly in the Admin Dashboard.

---

## 5. Run Locally

Open two terminals:

**Terminal 1 (Backend API):**
```bash
cd backend
npm run dev
```

**Terminal 2 (Frontend Vite app):**
```bash
cd frontend
npm run dev
```

- Public website: `http://localhost:5173`
- Admin sign-in: `http://localhost:5173/admin/login`

Run backend verification tests anytime:
```bash
cd backend
npm test
```

---

## 6. Deploying with Persistent Disk

Uploaded photos are saved locally under `backend/uploads/services` and `backend/uploads/projects` and served via `/uploads/...`. Because container platforms (Render, Railway, Fly.io, VPS) wipe ephemeral containers on redeploy, attach a persistent disk volume:

1. **Mount a persistent volume** at `/app/backend/uploads` (or your host's equivalent path pointing to `backend/uploads`).
2. **Set `NODE_ENV=production`** and `CLIENT_URL=https://yourdomain.com` in your backend environment settings (this activates `Secure` and `SameSite=Strict` cookies and strict HTTPS CORS).
3. **Build the frontend** (`cd frontend && npm run build`) and deploy `frontend/dist` to your static host or CDN, with `VITE_API_URL=https://api.yourdomain.com`.
4. Ensure your reverse proxy (Nginx / Cloudflare / Render) forwards `X-Forwarded-Proto` so Express `trust proxy` handles `Secure` cookies correctly.

---

## 7. Backup Strategy

1. **Database Backup (`mongodump`):**
   Schedule regular snapshots of your MongoDB database:
   ```bash
   mongodump --uri="$MONGO_URI" --out="./backups/mongo-$(date +%F)"
   ```
2. **Uploaded Photos Backup:**
   Archive the `backend/uploads/` folder alongside your database dump:
   ```bash
   tar -czf "./backups/uploads-$(date +%F).tar.gz" backend/uploads
   ```
3. Store backups off-server (e.g., encrypted local drive or private backup bucket).
