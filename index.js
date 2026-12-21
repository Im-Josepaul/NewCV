import "dotenv/config";
import express from "express";
import cors from "cors";
import { rateLimit } from "express-rate-limit";
import { asc, desc, eq } from "drizzle-orm";
import { db, pool, checkDbConnection } from "./database/db/index.js";
import {
  siteProfile,
  aboutInfoItems,
  socialLinks,
  counters,
  skillBars,
  skillGroups,
  techFocusItems,
  resumeEntries,
  projects,
  contactMessages,
} from "./database/db/schema.js";
import { requireAdminAuth } from "./server/auth.js";
import { sendContactNotification } from "./server/mailer.js";
import { createCrudRouter } from "./server/crud.js";
import {
  contactMessageSchema,
  contactMessagePatchSchema,
  profilePatchSchema,
  aboutInfoCreateSchema,
  aboutInfoPatchSchema,
  socialLinkCreateSchema,
  socialLinkPatchSchema,
  counterCreateSchema,
  counterPatchSchema,
  skillBarCreateSchema,
  skillBarPatchSchema,
  skillGroupCreateSchema,
  skillGroupPatchSchema,
  techFocusCreateSchema,
  techFocusPatchSchema,
  resumeEntryCreateSchema,
  resumeEntryPatchSchema,
  projectCreateSchema,
  projectPatchSchema,
  idParamSchema,
  formatZodError,
} from "./server/validation.js";

const app = express();
const port = Number(process.env.PORT ?? 3000);
const host = process.env.HOST ?? "0.0.0.0";

const allowedOrigins = (process.env.ALLOWED_ORIGINS ?? "")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);

app.set("trust proxy", 1);
app.use(express.json({ limit: "256kb" }));
app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.length === 0) {
        return callback(null, true);
      }
      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error("Origin not allowed by CORS."));
    },
    credentials: true,
  })
);

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many messages submitted. Please try again later." },
});

/**
 * Loads portfolio payload from PostgreSQL.
 * Public mode returns only isVisible=true records and excludes contact_messages.
 */
async function loadPortfolio({ includeHidden = false } = {}) {
  const ordered = (table) =>
    includeHidden
      ? db.select().from(table).orderBy(asc(table.sortOrder), asc(table.id))
      : db
          .select()
          .from(table)
          .where(eq(table.isVisible, true))
          .orderBy(asc(table.sortOrder), asc(table.id));

  const [
    profileRows,
    aboutInfoRows,
    socialRows,
    counterRows,
    skillBarRows,
    skillGroupRows,
    techFocusRows,
    resumeRows,
    projectRows,
  ] = await Promise.all([
    db.select().from(siteProfile).where(eq(siteProfile.id, 1)),
    ordered(aboutInfoItems),
    ordered(socialLinks),
    ordered(counters),
    ordered(skillBars),
    ordered(skillGroups),
    ordered(techFocusItems),
    ordered(resumeEntries),
    ordered(projects),
  ]);

  return {
    profile: profileRows[0] ?? null,
    aboutInfo: aboutInfoRows,
    socialLinks: socialRows,
    counters: counterRows,
    skillBars: skillBarRows,
    skillGroups: skillGroupRows,
    techFocusItems: techFocusRows,
    resumeEntries: resumeRows,
    projects: projectRows,
  };
}

// ---------------------------------------------------------------------------
// Public API Routes
// ---------------------------------------------------------------------------

app.get("/api/health", async (_req, res) => {
  try {
    await checkDbConnection();
    res.json({ status: "ok", database: "connected", uptime: Math.round(process.uptime()) });
  } catch (err) {
    console.error("[health] Database check failed:", err.message);
    res.status(503).json({ status: "degraded", database: "unreachable" });
  }
});

app.get("/api/portfolio", async (_req, res, next) => {
  try {
    const data = await loadPortfolio({ includeHidden: false });
    if (!data.profile) {
      return res.status(404).json({
        error: "Portfolio profile not seeded yet. Run `npm run db:seed`.",
      });
    }
    res.set("Cache-Control", "no-store");
    return res.json(data);
  } catch (err) {
    return next(err);
  }
});

app.post("/api/contact", contactLimiter, async (req, res, next) => {
  try {
    const parsed = contactMessageSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json(formatZodError(parsed.error));
    }

    const [saved] = await db
      .insert(contactMessages)
      .values(parsed.data)
      .returning({
        id: contactMessages.id,
        name: contactMessages.name,
        email: contactMessages.email,
        subject: contactMessages.subject,
        message: contactMessages.message,
        createdAt: contactMessages.createdAt,
      });

    // Non-blocking notification stub for future Gmail token mailer integration
    sendContactNotification(saved).catch((err) => {
      console.error("[mailer] Notification hook failed:", err.message);
    });

    return res.status(201).json({
      ok: true,
      id: saved.id,
      message: "Your message has been sent. Thank you!",
    });
  } catch (err) {
    return next(err);
  }
});

// ---------------------------------------------------------------------------
// Authenticated Admin API Routes (ready for your future Admin CRUD website)
// ---------------------------------------------------------------------------

const adminRouter = express.Router();
adminRouter.use(requireAdminAuth);

adminRouter.get("/portfolio", async (_req, res, next) => {
  try {
    const data = await loadPortfolio({ includeHidden: true });
    res.json(data);
  } catch (err) {
    next(err);
  }
});

adminRouter.get("/profile", async (_req, res, next) => {
  try {
    const [row] = await db.select().from(siteProfile).where(eq(siteProfile.id, 1));
    if (!row) return res.status(404).json({ error: "Profile not found." });
    return res.json(row);
  } catch (err) {
    return next(err);
  }
});

adminRouter.patch("/profile", async (req, res, next) => {
  try {
    const parsed = profilePatchSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json(formatZodError(parsed.error));
    }
    const [updated] = await db
      .update(siteProfile)
      .set({ ...parsed.data, updatedAt: new Date() })
      .where(eq(siteProfile.id, 1))
      .returning();
    if (!updated) return res.status(404).json({ error: "Profile not found." });
    return res.json(updated);
  } catch (err) {
    return next(err);
  }
});

adminRouter.use(
  "/about-info",
  createCrudRouter({
    table: aboutInfoItems,
    createSchema: aboutInfoCreateSchema,
    patchSchema: aboutInfoPatchSchema,
  })
);
adminRouter.use(
  "/social-links",
  createCrudRouter({
    table: socialLinks,
    createSchema: socialLinkCreateSchema,
    patchSchema: socialLinkPatchSchema,
  })
);
adminRouter.use(
  "/counters",
  createCrudRouter({
    table: counters,
    createSchema: counterCreateSchema,
    patchSchema: counterPatchSchema,
  })
);
adminRouter.use(
  "/skill-bars",
  createCrudRouter({
    table: skillBars,
    createSchema: skillBarCreateSchema,
    patchSchema: skillBarPatchSchema,
  })
);
adminRouter.use(
  "/skill-groups",
  createCrudRouter({
    table: skillGroups,
    createSchema: skillGroupCreateSchema,
    patchSchema: skillGroupPatchSchema,
  })
);
adminRouter.use(
  "/tech-focus",
  createCrudRouter({
    table: techFocusItems,
    createSchema: techFocusCreateSchema,
    patchSchema: techFocusPatchSchema,
  })
);
adminRouter.use(
  "/resume-entries",
  createCrudRouter({
    table: resumeEntries,
    createSchema: resumeEntryCreateSchema,
    patchSchema: resumeEntryPatchSchema,
  })
);
adminRouter.use(
  "/projects",
  createCrudRouter({
    table: projects,
    createSchema: projectCreateSchema,
    patchSchema: projectPatchSchema,
    touchUpdatedAt: true,
  })
);

// Contact messages inbox (read / mark read / delete)
adminRouter.get("/contact-messages", async (_req, res, next) => {
  try {
    const rows = await db
      .select()
      .from(contactMessages)
      .orderBy(desc(contactMessages.createdAt), desc(contactMessages.id));
    res.json(rows);
  } catch (err) {
    next(err);
  }
});

adminRouter.patch("/contact-messages/:id", async (req, res, next) => {
  try {
    const idResult = idParamSchema.safeParse(req.params.id);
    if (!idResult.success) {
      return res.status(400).json({ error: "Invalid ID parameter." });
    }
    const parsed = contactMessagePatchSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json(formatZodError(parsed.error));
    }
    const [updated] = await db
      .update(contactMessages)
      .set(parsed.data)
      .where(eq(contactMessages.id, idResult.data))
      .returning();
    if (!updated) return res.status(404).json({ error: "Message not found." });
    return res.json(updated);
  } catch (err) {
    return next(err);
  }
});

adminRouter.delete("/contact-messages/:id", async (req, res, next) => {
  try {
    const idResult = idParamSchema.safeParse(req.params.id);
    if (!idResult.success) {
      return res.status(400).json({ error: "Invalid ID parameter." });
    }
    const [deleted] = await db
      .delete(contactMessages)
      .where(eq(contactMessages.id, idResult.data))
      .returning();
    if (!deleted) return res.status(404).json({ error: "Message not found." });
    return res.json({ deleted: true, id: deleted.id });
  } catch (err) {
    return next(err);
  }
});

app.use("/api/admin", adminRouter);

// 404 & Error handling
app.use((_req, res) => {
  res.status(404).json({ error: "Endpoint not found." });
});

app.use((err, _req, res, _next) => {
  if (err?.message === "Origin not allowed by CORS.") {
    return res.status(403).json({ error: err.message });
  }
  if (err?.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Invalid JSON payload." });
  }
  console.error("[server] Unhandled error:", err);
  return res.status(500).json({ error: "Internal server error." });
});

const server = app.listen(port, host, () => {
  console.log(`Backend API server running at http://${host}:${port}`);
});

const shutdown = async (signal) => {
  console.log(`[server] Received ${signal}, shutting down gracefully...`);
  server.close(async () => {
    await pool.end().catch(() => {});
    process.exit(0);
  });
};

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));
