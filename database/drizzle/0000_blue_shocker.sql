CREATE TYPE "public"."column_side" AS ENUM('left', 'right');--> statement-breakpoint
CREATE TYPE "public"."resume_section" AS ENUM('experience', 'education', 'leadership', 'certification', 'publication');--> statement-breakpoint
CREATE TABLE "about_info_items" (
	"id" serial PRIMARY KEY NOT NULL,
	"column_side" "column_side" NOT NULL,
	"label" text NOT NULL,
	"value" text NOT NULL,
	"href" text,
	"sort_order" integer DEFAULT 0 NOT NULL,
	"is_visible" boolean DEFAULT true NOT NULL
);
--> statement-breakpoint
CREATE TABLE "contact_messages" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"email" text NOT NULL,
	"subject" text NOT NULL,
	"message" text NOT NULL,
	"is_read" boolean DEFAULT false NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "counters" (
	"id" serial PRIMARY KEY NOT NULL,
	"label" text NOT NULL,
	"target_value" integer NOT NULL,
	"icon_class" text NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL,
	"is_visible" boolean DEFAULT true NOT NULL
);
--> statement-breakpoint
CREATE TABLE "projects" (
	"id" serial PRIMARY KEY NOT NULL,
	"title" text NOT NULL,
	"meta" text NOT NULL,
	"icon_class" text NOT NULL,
	"url" text,
	"open_in_new_tab" boolean DEFAULT true NOT NULL,
	"bullets" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL,
	"is_visible" boolean DEFAULT true NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "resume_entries" (
	"id" serial PRIMARY KEY NOT NULL,
	"section_type" "resume_section" NOT NULL,
	"title" text NOT NULL,
	"organization" text NOT NULL,
	"period" text,
	"description" text,
	"bullets" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL,
	"is_visible" boolean DEFAULT true NOT NULL
);
--> statement-breakpoint
CREATE TABLE "site_profile" (
	"id" integer PRIMARY KEY DEFAULT 1 NOT NULL,
	"name" text NOT NULL,
	"site_title" text NOT NULL,
	"meta_description" text DEFAULT '' NOT NULL,
	"meta_keywords" text DEFAULT '' NOT NULL,
	"role_headline" text NOT NULL,
	"tagline" text NOT NULL,
	"bio_html" text NOT NULL,
	"typed_items" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"profile_image_url" text NOT NULL,
	"location" text NOT NULL,
	"resume_summary" text NOT NULL,
	"resume_highlights" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "skill_bars" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"percentage" integer NOT NULL,
	"column_side" "column_side" NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL,
	"is_visible" boolean DEFAULT true NOT NULL
);
--> statement-breakpoint
CREATE TABLE "skill_groups" (
	"id" serial PRIMARY KEY NOT NULL,
	"category" text NOT NULL,
	"items_text" text NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL,
	"is_visible" boolean DEFAULT true NOT NULL
);
--> statement-breakpoint
CREATE TABLE "social_links" (
	"id" serial PRIMARY KEY NOT NULL,
	"platform" text NOT NULL,
	"url" text NOT NULL,
	"icon_class" text NOT NULL,
	"show_in_header" boolean DEFAULT true NOT NULL,
	"show_in_contact" boolean DEFAULT true NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL,
	"is_visible" boolean DEFAULT true NOT NULL
);
--> statement-breakpoint
CREATE TABLE "tech_focus_items" (
	"id" serial PRIMARY KEY NOT NULL,
	"title" text NOT NULL,
	"icon_class" text NOT NULL,
	"color_hex" text NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL,
	"is_visible" boolean DEFAULT true NOT NULL
);
