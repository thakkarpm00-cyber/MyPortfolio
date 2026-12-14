# Piyush Thakkar — Developer Portfolio

Modern, responsive personal developer portfolio built with **Next.js**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Customization

All personal details, availability indicator, social links, joining date, education details, resume path, and project entries live in:

- `src/config/portfolio.ts`
- `public/resume/Piyush_Thakkar_Resume.pdf` (replace with your updated PDF resume)
- `public/images/projects/` (project preview screenshots)

## Contact Form & Messages Inbox (`/messages`)

Messages submitted through the contact form are saved via `POST /api/messages` and can be viewed on the **`/messages`** page (search, filter unread/read, mark read/unread, copy email, quick reply, and delete).

- **Local Development**: Messages are stored automatically in `data/messages.json` (gitignored).
- **Vercel / Production Deployment**:
  - Set `KV_REST_API_URL` and `KV_REST_API_TOKEN` (from Upstash Redis / Vercel KV) in Vercel Environment Variables so messages persist across serverless instances.
  - Set `MESSAGES_ADMIN_PASSCODE` to lock `/messages` behind an HTTP-only cookie passcode prompt before deploying publicly.
- Set `NEXT_PUBLIC_SITE_URL` to your production domain (e.g. `https://your-domain.vercel.app`) for `sitemap.xml`, `robots.txt`, and Open Graph metadata.

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Verification

```bash
npm run lint
npm run build
npm run start
```

## Deploy on Vercel

1. Push the repository to GitHub.
2. Import the repository in Vercel.
3. Add the environment variables from `.env.example` in **Project Settings -> Environment Variables**.
4. Deploy.
