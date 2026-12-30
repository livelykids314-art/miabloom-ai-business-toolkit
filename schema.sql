CREATE TABLE IF NOT EXISTS members (
 id BIGSERIAL PRIMARY KEY,
 name TEXT NOT NULL,
 email TEXT NOT NULL UNIQUE,
 password_hash TEXT NOT NULL,
 status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','approved','rejected')),
 created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
-- Persetujuan admin: jalankan setelah memeriksa pendaftaran.
-- UPDATE members SET status = 'approved' WHERE lower(email) = lower('email-member@contoh.com');
-- Menolak: UPDATE members SET status = 'rejected' WHERE lower(email) = lower('email-member@contoh.com');
