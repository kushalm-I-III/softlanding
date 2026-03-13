# Softlanding

A peer guide and events platform for international students. Share practical settling-in advice, vote on tip accuracy, discover cross-campus events, and signal attendance — all from people who've been in your shoes.

## Tech Stack

- **Next.js** (App Router)
- **InstantDB** (database + magic code auth)
- **Tailwind CSS**

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create `.env.local` with your InstantDB App ID:

   ```
   NEXT_PUBLIC_INSTANT_APP_ID=01e16241-c4ad-4492-9151-896bbf6a5097
   ```

3. Push the schema to InstantDB (requires InstantDB account):

   ```bash
   npx instant-cli init
   npx instant-cli push schema
   npx instant-cli push perms
   ```

4. Run locally:

   ```bash
   npm run dev
   ```

## Deploy to Vercel

1. Push your code to a Git repository.
2. Import the project in [Vercel](https://vercel.com).
3. Add this environment variable in project settings:
   - `NEXT_PUBLIC_INSTANT_APP_ID` = `01e16241-c4ad-4492-9151-896bbf6a5097`
4. Deploy. No additional configuration is needed for Next.js on Vercel.

## Features

- **Magic code login** — Email + 6-digit verification code
- **Guides** — Post tips (Housing, Banking, Campus Life, etc.), vote Accurate/Outdated, comment
- **Events** — Post cross-campus events, mark Going/Interested/Not Going
- **My Saves** — Saved guides and RSVPed events in one place
- **Profile** — Your guides, events, and university
