import express from "express";
import { asc, eq } from "drizzle-orm";
import { db } from "../database/db/index.js";
import { formatZodError, idParamSchema, reorderSchema } from "./validation.js";

/**
 * Creates a reusable CRUD + reorder Express router for an ordered Drizzle table.
 * Designed for the future Admin CRUD website so every portfolio table shares
 * consistent REST semantics.
 */
export function createCrudRouter({
  table,
  createSchema,
  patchSchema,
  touchUpdatedAt = false,
}) {
  const router = express.Router();

  router.get("/", async (_req, res, next) => {
    try {
      const rows = await db
        .select()
        .from(table)
        .orderBy(asc(table.sortOrder), asc(table.id));
      res.json(rows);
    } catch (err) {
      next(err);
    }
  });

  router.get("/:id", async (req, res, next) => {
    try {
      const idResult = idParamSchema.safeParse(req.params.id);
      if (!idResult.success) {
        return res.status(400).json({ error: "Invalid ID parameter." });
      }
      const [row] = await db
        .select()
        .from(table)
        .where(eq(table.id, idResult.data));
      if (!row) {
        return res.status(404).json({ error: "Record not found." });
      }
      return res.json(row);
    } catch (err) {
      return next(err);
    }
  });

  router.post("/", async (req, res, next) => {
    try {
      const parsed = createSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json(formatZodError(parsed.error));
      }
      const [created] = await db.insert(table).values(parsed.data).returning();
      return res.status(201).json(created);
    } catch (err) {
      return next(err);
    }
  });

  router.patch("/reorder", async (req, res, next) => {
    try {
      const parsed = reorderSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json(formatZodError(parsed.error));
      }
      await db.transaction(async (tx) => {
        for (const item of parsed.data.items) {
          await tx
            .update(table)
            .set({
              sortOrder: item.sortOrder,
              ...(touchUpdatedAt ? { updatedAt: new Date() } : {}),
            })
            .where(eq(table.id, item.id));
        }
      });
      const updated = await db
        .select()
        .from(table)
        .orderBy(asc(table.sortOrder), asc(table.id));
      return res.json(updated);
    } catch (err) {
      return next(err);
    }
  });

  router.patch("/:id", async (req, res, next) => {
    try {
      const idResult = idParamSchema.safeParse(req.params.id);
      if (!idResult.success) {
        return res.status(400).json({ error: "Invalid ID parameter." });
      }
      const parsed = patchSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json(formatZodError(parsed.error));
      }
      if (Object.keys(parsed.data).length === 0) {
        return res.status(400).json({ error: "Provide at least one field to update." });
      }
      const [updated] = await db
        .update(table)
        .set({
          ...parsed.data,
          ...(touchUpdatedAt ? { updatedAt: new Date() } : {}),
        })
        .where(eq(table.id, idResult.data))
        .returning();
      if (!updated) {
        return res.status(404).json({ error: "Record not found." });
      }
      return res.json(updated);
    } catch (err) {
      return next(err);
    }
  });

  router.delete("/:id", async (req, res, next) => {
    try {
      const idResult = idParamSchema.safeParse(req.params.id);
      if (!idResult.success) {
        return res.status(400).json({ error: "Invalid ID parameter." });
      }
      const [deleted] = await db
        .delete(table)
        .where(eq(table.id, idResult.data))
        .returning();
      if (!deleted) {
        return res.status(404).json({ error: "Record not found." });
      }
      return res.json({ deleted: true, id: deleted.id });
    } catch (err) {
      return next(err);
    }
  });

  return router;
}
