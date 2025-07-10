-- Add a 'slug' column to the 'apps' table
alter table "public"."apps" add column "slug" text;

-- Add a unique constraint to the 'slug' column to ensure no two apps have the same slug
alter table "public"."apps" add constraint "apps_slug_key" unique ("slug");

-- Add a comment to the 'slug' column for clarity
comment on column "public"."apps"."slug" is 'URL-friendly unique identifier for the app';
