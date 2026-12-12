# Next.js + WordPress (headless) starter

Next.js 16 frontend that reads posts and pages from the WordPress REST API.
With no configuration it shows built-in sample content, so a Vercel deploy works immediately.

## Run locally
    npm install
    npm run dev          # http://localhost:3000 (sample content)

## Local WordPress (optional, needs Docker)
    docker compose up -d # http://localhost:8080 - finish the install wizard
    # Settings > Permalinks > choose "Post name"
    cp .env.example .env.local   # set WORDPRESS_API_URL=http://localhost:8080
    npm run dev

## Deploy to Vercel
1. Push this folder to a GitHub repo.
2. vercel.com > Add New > Project > import the repo (framework: Next.js, no other settings).
3. Deploy. You will see sample content.
4. Host WordPress somewhere with PHP + MySQL, then in Vercel > Settings > Environment Variables add
   WORDPRESS_API_URL = https://your-wordpress-site.com   and redeploy.

(CLI alternative: `npx vercel` then `npx vercel --prod`.)

## Notes
- Pages revalidate every 60 seconds, so WordPress edits appear within a minute.
- WordPress needs "Post name" permalinks for /wp-json to work reliably.
- Vercel Hobby is for non-commercial use; fine for testing.
