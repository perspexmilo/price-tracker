
import { pgTable, serial, varchar, timestamp, integer, numeric, date, text } from "drizzle-orm/pg-core";

export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull().unique(),
  category: varchar("category", { length: 100 }),
  createdAt: timestamp("created_at").defaultNow(),
});

export const variants = pgTable("variants", {
  id: serial("id").primaryKey(),
  productId: integer("product_id")
    .references(() => products.id, { onDelete: 'cascade' })
    .notNull(),
  name: varchar("name", { length: 255 }).notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const priceChanges = pgTable("price_changes", {
  id: serial("id").primaryKey(),
  productId: integer("product_id")
    .references(() => products.id)
    .notNull(),
  variantId: integer("variant_id")
    .references(() => variants.id)
    .notNull(),
  oldPrice: numeric("old_price", { precision: 10, scale: 2 }),
  percentageChange: numeric("percentage_change", { precision: 6, scale: 2 }),
  newPrice: numeric("new_price", { precision: 10, scale: 2 }),
  effectiveDate: date("effective_date").notNull(),
  supplier: varchar("supplier", { length: 255 }),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
});
