-- "Design my website" previews on /webstudio: one row per generated design, reused per domain for a week.
CREATE TABLE previews (
  id TEXT PRIMARY KEY,
  domain TEXT NOT NULL,
  url TEXT NOT NULL,
  spec TEXT NOT NULL,
  source TEXT NOT NULL,
  ip TEXT,
  created_at INTEGER NOT NULL
);
CREATE INDEX previews_domain ON previews (domain, created_at DESC);
CREATE INDEX previews_ip ON previews (ip, created_at DESC);
