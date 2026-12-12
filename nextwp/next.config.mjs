const wp = process.env.WORDPRESS_API_URL;
let remotePatterns = [];
if (wp) {
  try {
    const u = new URL(wp);
    remotePatterns = [{ protocol: u.protocol.replace(":", ""), hostname: u.hostname }];
  } catch {}
}

/** @type {import('next').NextConfig} */
const nextConfig = { images: { remotePatterns } };
export default nextConfig;
