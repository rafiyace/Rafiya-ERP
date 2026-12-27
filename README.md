# রাফিয়া কনস্ট্রাকশন ও ইঞ্জিনিয়ারিং — GitHub Deploy

এই জিপে GitHub Actions (`.github/workflows/deploy-vercel.yml`) সহ সম্পূর্ণ Vite + React প্রজেক্ট আছে।

## GitHub Secrets (একবার সেট করুন)
Repository **Settings → Secrets and variables → Actions** এ নিচের ৩টি Secret দিন:
- `VERCEL_TOKEN`
- `VERCEL_ORG_ID`
- `VERCEL_PROJECT_ID`

`main` ব্রাঞ্চে পুশ করলেই অটোমেটিক Vercel-এ ডিপ্লয় হবে।
