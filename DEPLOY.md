# Deployment Guide

This guide explains how to deploy the FortiPass application to Vercel.

## Prerequisites

- A [Vercel Account](https://vercel.com/signup).
- [Vercel CLI](https://vercel.com/docs/cli) installed (`npm i -g vercel`) OR GitHub integration.

## Option 1: Deploying via GitHub Integration (Recommended)

This method automatically deploys your app whenever you push to GitHub.

### 1. Push your code to GitHub
Ensure your latest code is pushed to your GitHub repository.

```bash
git add .
git commit -m "Prepare for deployment"
git push origin main
```

### 2. Import Project in Vercel
1.  Go to your [Vercel Dashboard](https://vercel.com/dashboard).
2.  Click **"Add New..."** -> **"Project"**.
3.  Import your `FortiPass` repository.

### 3. Configure Backend (Express)
Since this is a monorepo with two distinct parts (`frontend` and `backend`), you might want to deploy them as two separate Vercel projects or use Vercel's monorepo support.

**Method A: Deploy Backend as a Serverless Function**
1.  In the "Import Project" screen, select the root directory.
2.  Vercel should detect the `backend` folder. However, for a clean separation:
    *   **Root Directory**: `backend`
    *   **Framework Preset**: Other
    *   **Build Command**: `npm install` (or leave default)
    *   **Output Directory**: `.` (or leave default)
3.  Click **Deploy**.
4.  Once deployed, copy the **Deployment URL** (e.g., `https://fortipass-backend.vercel.app`).

### 4. Configure Frontend (Next.js)
1.  Go back to the dashboard and **Add New Project** again.
2.  Import the same `FortiPass` repository.
3.  **Root Directory**: Edit this to `frontend`.
4.  **Framework Preset**: Next.js (should be auto-detected).
5.  **Environment Variables**:
    *   Add `NEXT_PUBLIC_API_URL` and set it to your Backend URL (e.g., `https://fortipass-backend.vercel.app`).
6.  Click **Deploy**.

## Option 2: Deploying via Vercel CLI

### Deploy Backend
```bash
cd backend
vercel
```
- Follow the prompts.
- Note the production URL.

### Deploy Frontend
```bash
cd ../frontend
vercel
```
- Follow the prompts.
- When asked "Want to modify these settings?", answer **N** (unless you need to).
- Go to the Vercel dashboard for this project -> Settings -> Environment Variables.
- Add `NEXT_PUBLIC_API_URL` with your backend URL.
- Redeploy: `vercel --prod`

## Verification
1.  Open your Frontend URL.
2.  Type a password.
3.  Ensure the strength meter updates (this confirms the API is working).
