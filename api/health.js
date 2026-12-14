const DEFAULT_SUPABASE_URL = 'https://qytsymptnlonaryonoxx.supabase.co';

export default function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');

  res.status(200).json({
    ok: true,
    store: 'MIC STORE',
    runtime: 'vercel-serverless',
    supabaseConfigured: Boolean(process.env.SUPABASE_URL || DEFAULT_SUPABASE_URL),
    timestamp: new Date().toISOString()
  });
}
