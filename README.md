# Divyang-Setu

**Divyang-Setu** ("bridge for the differently-abled") is a full-stack web platform that connects **Persons with Disabilities (PWDs)** with **donors** who want to support them. PWDs create a verified profile and a wishlist of things they need, such as a wheelchair, a hearing aid or a laptop with accessibility software. Donors browse those profiles and fund wishlist items directly through Razorpay.

The platform also brings together job listings, government scheme information and direct messaging, and is designed to be usable with text-to-speech, voice navigation and a high-contrast theme.

**Live demo:** https://divyang-setu.vercel.app

## The problem

Many PWDs need specific assistive equipment or financial support but have no easy way to reach people willing to help, and donors have no way to know whether a request is genuine or where their money goes. Divyang-Setu addresses both sides:

- **Verified needs:** PWDs upload their disability certificate, which is checked with OCR (Tesseract) before their profile is marked verified.
- **Transparent giving:** every donation is tied to a specific person and is allocated to their wishlist items by priority, so donors can see what their money funded.
- **More than money:** job listings, scheme information and messaging help PWDs find work and support beyond donations.

## Two kinds of accounts

| Account | What they can do |
|---|---|
| **PWD (Person with Disability)** | Register, verify a disability certificate, build a wishlist, browse government schemes and accessible jobs, read community stories, and message donors |
| **Donor** | Browse PWD profiles and their wishlists, donate through Razorpay, track their donation history, and message the people they support |

## Features

- **Authentication:** registration and login for both account types, using JWT and bcrypt-hashed passwords, with protected routes on the frontend and backend.
- **PWD verification:** a disability certificate image is processed with Tesseract OCR to extract details such as the certificate number, name, disability type and percentage. Uploads that can't be read clearly go to manual review, and uploaded files are deleted after processing.
- **Wishlists:** PWDs add items with a category, amount, urgency and deadline. Funding progress updates automatically as donations arrive.
- **Donations (Razorpay):**
  - The server creates a Razorpay order, then **verifies the payment signature on the server** before recording any funds.
  - Each payment can only be processed once.
  - Verified funds are allocated to the PWD's wishlist items, highest urgency first.
- **Donor dashboard:** browse and search PWD profiles, see their wishlists, and view your donation history.
- **Job listings:** live listings from the JSearch API with accessibility-related tags, plus jobs posted directly on Divyang-Setu by inclusive employers.
- **Government schemes:** a searchable, filterable summary of disability-related schemes, with links to the official DEPwD portal.
- **Messaging:** one-to-one conversations between donors and PWDs. A thank-you message is sent automatically after a donation.
- **Accessibility:**
  - Text-to-speech and voice navigation using the Web Speech API.
  - A high-contrast yellow, black and white theme that also follows the system `prefers-contrast` setting.
  - Screen-reader announcements on route changes.
  - A responsive layout for mobile, tablet and desktop.

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | React 19, Material UI 7, React Router 7, Framer Motion, Axios |
| Backend | Node.js, Express 5 |
| Database | MongoDB Atlas with Mongoose |
| Auth and security | JWT, bcryptjs |
| Payments | Razorpay (test mode) |
| OCR | Tesseract.js, sharp |
| Jobs | JSearch API (RapidAPI) |
| Accessibility | Web Speech API (speech synthesis and recognition) |
| Hosting | Vercel (frontend and serverless backend) |

## Project structure

```
Divyang-Setu/
├── backend/
│   ├── controllers/      # Messaging logic
│   ├── middleware/       # JWT auth, upload handling
│   ├── models/           # Mongoose models (Disabled, Donor, WishlistItem, Donation, Message, JobPosting)
│   ├── routes/           # REST API routes
│   ├── utils/            # Error handling, JWT secret helper
│   └── server.js         # Express app entry point
└── frontend/
    ├── public/
    └── src/
        ├── components/   # Pages and UI components
        ├── context/      # Auth, theme, screen reader and voice navigation contexts
        ├── pages/        # PWD dashboard and messages pages
        └── utils/        # API client, high-contrast theme
```

## Running locally

**Prerequisites:** Node.js 18 or later, and MongoDB (local or Atlas).

```bash
git clone https://github.com/yashkinjale/Divyang-Setu.git
cd Divyang-Setu

# Backend
cd backend
cp .env.example .env      # then fill in your values
npm install
npm start                 # http://localhost:5000

# Frontend (in a second terminal)
cd frontend
cp .env.example .env
npm install
npm start                 # http://localhost:3000
```

To try donations, use Razorpay test keys and Razorpay's published [test card details](https://razorpay.com/docs/payments/payments/test-card-details/). No real money is charged in test mode.

## API overview

Every endpoint starts with `/api`. A 🔒 means the endpoint needs a JWT (`Authorization: Bearer <token>`).

| Method | Endpoint | Description |
|---|---|---|
| POST | `/donors/register`, `/donors/login` | Donor sign-up and login |
| POST | `/disabled/register`, `/disabled/login` | PWD sign-up and login |
| GET / PUT | `/disabled/profile` 🔒 | Get or update your PWD profile |
| GET | `/disabled/profile/public` | Public PWD profiles with their wishlists |
| POST | `/pwd/verify` 🔒 | Upload a disability certificate for OCR verification |
| GET / POST | `/wishlist` 🔒 | List or create your wishlist items |
| PATCH / DELETE | `/wishlist/:id` 🔒 | Update or delete your own wishlist item |
| POST | `/donations/create-order` | Create a Razorpay order for a PWD |
| POST | `/donations/verify-payment` | Verify the Razorpay signature and allocate funds |
| GET | `/donations/my-donations` 🔒 | A donor's donation history |
| GET | `/donations/history/:pwdId`, `/donations/stats/:pwdId` | Donations a PWD has received |
| GET | `/jobs` | Accessible job listings (JSearch) |
| GET / POST | `/job-postings` (POST 🔒) | Jobs posted on Divyang-Setu |
| GET | `/schemes`, `/schemes/recommended`, `/schemes/:id` | Government scheme information |
| GET | `/messages/conversations/:userId` 🔒 | Your conversation list |
| GET | `/messages/:userId/:chatWithId` 🔒 | Messages between you and another user |
| POST | `/messages/send` 🔒 | Send a message |
| GET | `/health` | Health check |

## Security notes

- Passwords are hashed with bcrypt, and secrets live in environment variables (see `.env.example`).
- Razorpay payment signatures are verified on the server with HMAC-SHA256. The frontend success screen never decides whether a payment succeeded.
- Users can only read and change their own messages, profile and wishlist items.
- Certificate uploads are restricted by file type and size, and are deleted as soon as OCR finishes.

## Team & contributions

Built as a final-year diploma project.

- **Yash Kinjale** — project lead and majority of the build: authentication & JWT, PWD/donor profiles, wishlists, the Razorpay donation flow (server-side signature verification and fund allocation), government schemes, job listings (JSearch integration), messaging, the Express/MongoDB backend, and deployment.
- **Atharva Surve** — PWD certificate verification (Tesseract OCR), the high-contrast accessibility theme, the landing and About pages, and overall UI.
- **Sujal** and **Jayraj** — documentation.
