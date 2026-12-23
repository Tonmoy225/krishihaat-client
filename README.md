# KrishiHaat

Farm-to-Home Harvest Pre-Order Platform (Client).

## Purpose
Verified farmer groups (operators) post upcoming harvest batches. Buyers pre-order kg and pay online with SSLCommerz. The admin manages crops, verifies operators and watches analytics.

## Live URL

- Client: https://krishihaat-client-vert.vercel.app/
- Server: https://krishihaat-server-omega.vercel.app/

## Test Accounts

### Main accounts

| Role | Email | Password |
|------|-------|----------|
| Admin | itonmoy92@gmail.com | Tonmoy121 |
| Operator (verified) | barind1@krishihaat.demo | Tonmoy121 |
| User | buyer01@krishihaat.demo | Tonmoy121 |

### Demo accounts

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@krishihaat.demo | KrishiHaat@123 |
| Operator (verified) | barind@krishihaat.demo | KrishiHaat@123 |
| Operator (verified) | sundarban@krishihaat.demo | KrishiHaat@123 |
| User | buyer1@krishihaat.demo | KrishiHaat@123 |
| User | buyer2@krishihaat.demo | KrishiHaat@123 |
## Key Features
- Role-based auth (User, Operator, Admin) with BetterAuth, Google login and JWT
- Harvest batches with server-side search, filter, sort and pagination
- Pre-order with live price summary and SSLCommerz payment (sandbox)
- Operator dashboard: add, edit, delete batches, status flow, buyer list, stats
- Admin dashboard: analytics chart, crops CRUD, operator verification, all batches and transactions
- User dashboard: orders, payment history
- AI Harvest Assistant (Google Gemini): buyers ask questions and get recommendations from the real open batches
- Profile update with ImgBB photo upload, loading states, 404 page, toasts

## AI Feature
The Harvest Assistant chatbot (/ai-assistant) is for buyers. The client calls the server's POST /api/ai/chat. The server sends the chat plus the current open batches and crops to Gemini with a system instruction. The Gemini key stays on the server.

## Tech and npm Packages
Next.js (App Router), React, Tailwind CSS, framer-motion, react-icons, sonner, recharts, better-auth, mongodb

## Environment Variables (.env.local)
NEXT_PUBLIC_API_URL, MONGODB_URI, BETTER_AUTH_SECRET, BETTER_AUTH_URL, GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, NEXT_PUBLIC_IMGBB_KEY

## Run Locally
npm install, then npm run dev