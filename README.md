This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Inquiry form (Gupshup)

The rental inquiry form on the landing page and the test page at
`/other/inquiryTesting` (marked `noindex`) both submit to
`app/api/gupshup/route.ts`. That server route sends the details to the office
WhatsApp number through [Gupshup](https://docs.gupshup.io/reference/msg).
Visitors never leave the site and do not need a WhatsApp account.

Add these server-only variables to `.env.local` (see `.env.example`):

```
GUPSHUP_API_KEY=...
GUPSHUP_SOURCE=...
GUPSHUP_APP_NAME=...
GUPSHUP_RECIPIENT=...
```

Never prefix these with `NEXT_PUBLIC_`.

Things to know before going live:

- **24-hour session window.** Gupshup's text-message API sends session messages,
  which can only be delivered within 24 hours of the recipient's last message to
  the business number. Outside that window, an approved template message is
  required. Use a template if the landing page must notify the office reliably.
- Set the four Gupshup variables on the production host; they are not sent to the
  browser.
- The endpoint validates input, has a per-IP rate limit and a hidden honeypot
  field to reduce spam.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
