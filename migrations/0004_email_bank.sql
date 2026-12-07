-- Every email typed anywhere on smemarket.ae or growth.smemarket.ae, even when the form is never sent:
-- one row per address, kept up to date with whatever else the visitor typed next to it.
CREATE TABLE email_bank (
  email TEXT PRIMARY KEY,
  name TEXT,
  phone TEXT,
  business TEXT,
  site TEXT,
  first_page TEXT,
  last_page TEXT,
  forms TEXT,
  submitted INTEGER NOT NULL DEFAULT 0,
  hits INTEGER NOT NULL DEFAULT 1,
  first_seen INTEGER NOT NULL,
  last_seen INTEGER NOT NULL
);
CREATE INDEX email_bank_last_seen ON email_bank (last_seen DESC);
