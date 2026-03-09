## Between Us – One question a day

Between Us is a simple, warm SaaS web app to help couples strengthen their
relationship by answering one meaningful question every day.

### Tech stack

- **Next.js App Router** (TypeScript, Tailwind CSS)
- **Supabase** for authentication and database
- **Stripe** for subscription payments
- **OpenAI API** for weekly relationship insights

### Core features

- **Email-based login** using Supabase magic links
- **Invite partner via link** and pair accounts
- **Daily shared question** that both partners answer
- **Answers reveal together** only after both submit
- **Relationship timeline** of past questions and answers
- **Streak counter** for consecutive days answered
- **Premium**: weekly AI insights + PDF timeline export

### Database schema (Supabase)

Create these tables in Supabase:

- **users**
  - `id` (UUID, primary key, matches auth user id)
  - `email` (text, unique)
  - `partner_id` (UUID, nullable, references `users.id`)
- **questions**
  - `id` (UUID, primary key)
  - `text` (text)
  - `date` (date, unique per day)
- **answers**
  - `id` (UUID, primary key)
  - `user_id` (UUID, references `users.id`)
  - `question_id` (UUID, references `questions.id`)
  - `text` (text)
  - `created_at` (timestamp with time zone, default `now()`)

You can manage these via the Supabase SQL editor or migration files.

### Environment variables

Copy `.env.example` to `.env.local` and fill in your own values:

```bash
cp .env.example .env.local
```

Required keys:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `STRIPE_PUBLIC_KEY`
- `STRIPE_SECRET_KEY`
- `STRIPE_WEBHOOK_SECRET`
- `STRIPE_PRICE_ID_PREMIUM`
- `OPENAI_API_KEY`

### Running locally

```bash
npm install
npm run dev
```

Then open `http://localhost:3000` in your browser.

### Deploying to Vercel

1. Push this project to a Git repository (GitHub, GitLab, etc.).
2. Create a new project in Vercel and import the repository.
3. In Vercel project settings, add the environment variables listed above.
4. Connect your Supabase project and Stripe webhook URL to the deployed app.

Vercel will build and deploy automatically. The app is designed to work with
the default Vercel Next.js settings.

