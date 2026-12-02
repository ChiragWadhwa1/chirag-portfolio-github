import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

export const inquiries = sqliteTable("inquiries", {
  id: text("id").primaryKey(),
  receivedAt: integer("received_at").notNull(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  company: text("company").notNull(),
  website: text("website").notNull(),
  service: text("service").notNull(),
  volume: text("volume").notNull(),
  budget: text("budget").notNull(),
  details: text("details").notNull()
});
