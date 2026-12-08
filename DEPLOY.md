# Deploying LabBench Copilot to Vercel

Run these in a terminal, from the `labbench-copilot` folder. Do them **after run 2**
(the CST "after" test), so a mistake can't touch the test schedule.

You'll need a free Vercel account (https://vercel.com/signup). Signing up with an
email address is fine; GitHub isn't required.

## 1. Sign in to Vercel
```
npx vercel login
```
Follow the prompts in the terminal and the browser window it opens.

## 2. Link this folder to a new Vercel project
```
npx vercel link
```
Answer: set up this folder → yes; create a new project → yes; name → e.g. `labbench-copilot`;
code directory → `./` (the default). Vercel detects Next.js by itself.

## 3. Add the Groq key (you type it; never paste it into a chat)
```
npx vercel env add GROQ_API_KEY production
```
When asked for the value, paste your key from https://console.groq.com/keys and press Enter.
It's stored encrypted on Vercel's servers and is never sent to visitors' browsers.

Optional: change the per-visitor limit (default 5 analyses per visitor per day):
```
npx vercel env add VISITOR_DAILY_LIMIT production
```

## 4. Deploy
```
npx vercel --prod
```
The last line printed is your public link (ends in `.vercel.app`).

## What is NOT deployed
`.vercelignore` keeps these out: `test-images/` (including the copyrighted CST figures),
`test-results/`, `test-protocols/`, `head-to-head/`. `.env.local` (your local key) is never uploaded.

## Limits on the free tier
- Groq's free tier allows about 30 analyses per day **for all visitors combined**.
- Each visitor gets 5 per day (best effort: counts reset if Vercel restarts the server).
- When the shared allowance runs out, visitors see a clear "try again in about N hours" message.
- Your own testing on the deployed site uses the same allowance as your local tests: avoid
  running the test suite and heavy demo use on the same day.
