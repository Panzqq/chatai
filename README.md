# Neo AI Chat — Vercel Ready

Website chat AI fullstack dengan tema **neobrutalism**, animasi halus, dan integrasi **OpenAI** melalui backend **Next.js App Router**.

## Stack

- Next.js App Router
- Route Handler di `app/api/chat/route.ts`
- OpenAI official SDK
- Framer Motion untuk animasi

## Jalankan lokal

```bash
npm install
cp .env.example .env.local
npm run dev
```

Buka `http://localhost:3000`.

## Environment variables

Isi `.env.local`:

```env
OPENAI_API_KEY=your_openai_api_key
OPENAI_MODEL=gpt-5.4
NEXT_PUBLIC_APP_NAME=Neo AI Chat
```

## Deploy ke Vercel

1. Push project ini ke GitHub.
2. Import repository ke Vercel.
3. Tambahkan Environment Variables berikut di project Vercel:
   - `OPENAI_API_KEY`
   - `OPENAI_MODEL` (opsional, default `gpt-5.4`)
   - `NEXT_PUBLIC_APP_NAME` (opsional)
4. Deploy.

## Catatan keamanan

- Jangan simpan API key di frontend.
- Jangan commit `.env.local`.
- Semua request AI lewat route server `app/api/chat/route.ts`.

## Pengembangan lanjutan

- Streaming response
- Riwayat chat per user
- Login/auth
- Penyimpanan database
- Upload file
- Markdown renderer
