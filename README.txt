SETUP (Supabase + Vercel)
1. Create a Supabase project. Run setup.sql once in SQL Editor.
2. Authentication > Users: create the owner's email/password user. Copy its UUID and run the commented admin_users insert at the end of setup.sql with that UUID.
3. Fill config.js with project URL and publishable/anon key. Never use service_role key.
4. Deploy this folder as a static website to Vercel (no build command, output root). Open /admin/ and sign in.
5. Test adding/editing/deleting a product, then refresh the public catalogue on another device. Test a non-admin account cannot write. Existing static content is retained as offline fallback and SEO markup.
Media removal removes the catalogue reference, not the stored file; periodically clean unused uploads in Supabase Storage. Existing bundled images remain in assets. Category deletion requires moving/deleting its products first. No live credentials were supplied; database/auth integration has not been live tested. Business details and banners remain static; this version focuses on catalogue management. Video cards use the logo as a thumbnail for new video uploads. Do not deploy with empty config if admin access is required.
