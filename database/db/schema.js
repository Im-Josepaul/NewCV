import {
  pgTable,
  pgEnum,
  serial,
  integer,
  text,
  boolean,
  jsonb,
  timestamp,
} from "drizzle-orm/pg-core";

export const columnSideEnum = pgEnum("column_side", ["left", "right"]);

export const resumeSectionEnum = pgEnum("resume_section", [
  "experience",
  "education",
  "leadership",
  "certification",
  "publication",
]);

export const siteProfile = pgTable("site_profile", {
  id: integer("id").primaryKey().default(1),
  name: text("name").notNull(),
  siteTitle: text("site_title").notNull(),
  metaDescription: text("meta_description").notNull().default(""),
  metaKeywords: text("meta_keywords").notNull().default(""),
  roleHeadline: text("role_headline").notNull(),
  tagline: text("tagline").notNull(),
  bioHtml: text("bio_html").notNull(),
  typedItems: jsonb("typed_items").$type().default([]).notNull(),
  profileImageUrl: text("profile_image_url").notNull(),
  location: text("location").notNull(),
  resumeSummary: text("resume_summary").notNull(),
  resumeHighlights: jsonb("resume_highlights").$type().default([]).notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const aboutInfoItems = pgTable("about_info_items", {
  id: serial("id").primaryKey(),
  columnSide: columnSideEnum("column_side").notNull(),
  label: text("label").notNull(),
  value: text("value").notNull(),
  href: text("href"),
  sortOrder: integer("sort_order").default(0).notNull(),
  isVisible: boolean("is_visible").default(true).notNull(),
});

export const socialLinks = pgTable("social_links", {
  id: serial("id").primaryKey(),
  platform: text("platform").notNull(),
  url: text("url").notNull(),
  iconClass: text("icon_class").notNull(),
  showInHeader: boolean("show_in_header").default(true).notNull(),
  showInContact: boolean("show_in_contact").default(true).notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
  isVisible: boolean("is_visible").default(true).notNull(),
});

export const counters = pgTable("counters", {
  id: serial("id").primaryKey(),
  label: text("label").notNull(),
  targetValue: integer("target_value").notNull(),
  iconClass: text("icon_class").notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
  isVisible: boolean("is_visible").default(true).notNull(),
});

export const skillBars = pgTable("skill_bars", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  percentage: integer("percentage").notNull(),
  columnSide: columnSideEnum("column_side").notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
  isVisible: boolean("is_visible").default(true).notNull(),
});

export const skillGroups = pgTable("skill_groups", {
  id: serial("id").primaryKey(),
  category: text("category").notNull(),
  itemsText: text("items_text").notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
  isVisible: boolean("is_visible").default(true).notNull(),
});

export const techFocusItems = pgTable("tech_focus_items", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  iconClass: text("icon_class").notNull(),
  colorHex: text("color_hex").notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
  isVisible: boolean("is_visible").default(true).notNull(),
});

export const resumeEntries = pgTable("resume_entries", {
  id: serial("id").primaryKey(),
  sectionType: resumeSectionEnum("section_type").notNull(),
  title: text("title").notNull(),
  organization: text("organization").notNull(),
  period: text("period"),
  description: text("description"),
  bullets: jsonb("bullets").$type().default([]).notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
  isVisible: boolean("is_visible").default(true).notNull(),
});

export const projects = pgTable("projects", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  meta: text("meta").notNull(),
  iconClass: text("icon_class").notNull(),
  url: text("url"),
  openInNewTab: boolean("open_in_new_tab").default(true).notNull(),
  bullets: jsonb("bullets").$type().default([]).notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
  isVisible: boolean("is_visible").default(true).notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const contactMessages = pgTable("contact_messages", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  subject: text("subject").notNull(),
  message: text("message").notNull(),
  isRead: boolean("is_read").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
