const DEFAULT_SUPABASE_URL = 'https://qytsymptnlonaryonoxx.supabase.co';
const DEFAULT_SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_1iHgjMFF5qnlw3X8XXGSpw_3EHomYwL';

export default function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=60, s-maxage=300');

  const supabaseUrl = process.env.SUPABASE_URL || DEFAULT_SUPABASE_URL;
  const supabasePublishableKey =
    process.env.SUPABASE_PUBLISHABLE_KEY || DEFAULT_SUPABASE_PUBLISHABLE_KEY;

  res.status(200).json({
    store: 'MIC STORE',
    supabaseUrl,
    supabasePublishableKey
  });
}
