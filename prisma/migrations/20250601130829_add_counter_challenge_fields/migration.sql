ALTER TABLE "counters"
    ADD COLUMN "challenge_achieved_at" TIMESTAMP(3),
    ADD COLUMN "challenge_duration_days" INTEGER,
    ADD COLUMN "is_challenge" BOOLEAN DEFAULT false;
