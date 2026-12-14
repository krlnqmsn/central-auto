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

## Inquiry form (FormBeep)

The rental inquiry form is mirrored to [FormBeep](https://formbeep.com) by the
script loaded in `app/page.tsx`. FormBeep sends the WhatsApp notification to the
office — visitors never leave the site and do not need a WhatsApp account.

Setup:

- Set `NEXT_PUBLIC_FORMBEEP_API_KEY` in `.env.local` (public by design; restricted
  to domains you add in the FormBeep dashboard).
- Add your production domain (and `localhost` for testing) in the FormBeep
  dashboard.
- The form fields are detected automatically from their labels. To customize the
  WhatsApp message format, use FormBeep's "verify form" flow (submits one test
  entry) from the dashboard.
- Client-side validation prevents empty/invalid submissions from being mirrored.
  The hidden honeypot field is marked `data-formbeep-ignore` so FormBeep does
  not include it.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
