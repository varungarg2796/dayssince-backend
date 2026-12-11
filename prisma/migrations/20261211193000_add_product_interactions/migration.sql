CREATE TABLE "product_interactions" (
    "day" DATE NOT NULL,
    "event" VARCHAR(64) NOT NULL,
    "total" INTEGER NOT NULL DEFAULT 0,
    CONSTRAINT "product_interactions_pkey" PRIMARY KEY ("day", "event")
);
