import { nanoid } from "nanoid";
import {
  pgTable,
  serial,
  text,
  varchar,
  boolean,
  timestamp,
  pgEnum,
  integer,
} from "drizzle-orm/pg-core";

export const user = pgTable("M_USER", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  employeeNumber: integer("employeeNumber").notNull().unique(),
  email: text("email").notNull().unique(),
  emailVerified: boolean("email_verified")
    .$defaultFn(() => false)
    .notNull(),
  image: text("image"),
  createdAt: timestamp("created_at")
    .$defaultFn(() => /* @__PURE__*/ new Date())
    .notNull(),
  updatedAt: timestamp("updated_at")
    .$defaultFn(() => /* @__PURE__*/ new Date())
    .notNull(),
  archived: boolean("archived")
    .$defaultFn(() => false)
    .notNull(),
});

export const session = pgTable("M_SESSION", {
  id: text("id").primaryKey(),
  expiresAt: timestamp("expires_at").notNull(),
  token: text("token").notNull().unique(),
  createdAt: timestamp("created_at").notNull(),
  updatedAt: timestamp("updated_at").notNull(),
  ipAddress: text("ip_address"),
  userAgent: text("user_agent"),
  userId: text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
});

export const account = pgTable("M_ACCOUNT", {
  id: text("id").primaryKey(),
  accountId: text("account_id").notNull(),
  providerId: text("provider_id").notNull(),
  userId: text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  accessToken: text("access_token"),
  refreshToken: text("refresh_token"),
  idToken: text("id_token"),
  accessTokenExpiresAt: timestamp("access_token_expires_at"),
  refreshTokenExpiresAt: timestamp("refresh_token_expires_at"),
  scope: text("scope"),
  password: text("password"),
  createdAt: timestamp("created_at").notNull(),
  updatedAt: timestamp("updated_at").notNull(),
});

export const verification = pgTable("M_VERIFICATION", {
  id: text("id").primaryKey(),
  identifier: text("identifier").notNull(),
  value: text("value").notNull(),
  expiresAt: timestamp("expires_at").notNull(),
  createdAt: timestamp("created_at").$defaultFn(
    () => /* @__PURE__ */ new Date()
  ),
  updatedAt: timestamp("updated_at").$defaultFn(
    () => /* @__PURE__ */ new Date()
  ),
});

// export const agents = pgTable("agents", {
//   id: text("id")
//     .primaryKey()
//     .$defaultFn(() => nanoid()),
//   name: text("name").notNull(),
//   userId: text("user_id")
//     .notNull()
//     .references(() => user.id, { onDelete: "cascade" }),
//   instructions: text("instructions").notNull(),
//   createdAt: timestamp("created_at").notNull().defaultNow(),
//   updatedAt: timestamp("updated_at").notNull().defaultNow(),
// });

// export const meetingStatus = pgEnum("meeting_status", [
//   "upcoming",
//   "active",
//   "completed",
//   "processing",
//   "cancelled",
// ]);

// export const meetings = pgTable("meetings", {
//   id: text("id")
//     .primaryKey()
//     .$defaultFn(() => nanoid()),
//   name: text("name").notNull(),
//   userId: text("user_id")
//     .notNull()
//     .references(() => user.id, { onDelete: "cascade" }),
//   agentId: text("agent_id")
//     .notNull()
//     .references(() => agents.id, { onDelete: "cascade" }),
//   status: meetingStatus("status").notNull().default("upcoming"),
//   startedAt: timestamp("started_at"),
//   endedAt: timestamp("ended_at"),
//   transcriptUrl: text("transcript_url"),
//   recordingUrl: text("recording_url"),
//   summary: text("summary"),
//   createdAt: timestamp("created_at").notNull().defaultNow(),
//   updatedAt: timestamp("updated_at").notNull().defaultNow(),
// });

// -- ============================
// -- Table: user
// -- ============================
// CREATE TABLE "M_USER" (
//   id TEXT PRIMARY KEY,
//   name TEXT NOT NULL,
//   employeeNumber INTEGER NOT NULL UNIQUE,
//   email TEXT NOT NULL UNIQUE,
//   email_verified BOOLEAN NOT NULL DEFAULT FALSE,
//   image TEXT,
//   created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
//   updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
//   archived BOOLEAN NOT NULL DEFAULT FALSE
// );

// -- ============================
// -- Table: session
// -- ============================
// CREATE TABLE "M_SESSION" (
//   id TEXT PRIMARY KEY,
//   expires_at TIMESTAMP NOT NULL,
//   token TEXT NOT NULL UNIQUE,
//   created_at TIMESTAMP NOT NULL,
//   updated_at TIMESTAMP NOT NULL,
//   ip_address TEXT,
//   user_agent TEXT,
//   user_id TEXT NOT NULL REFERENCES "M_USER"(id) ON DELETE CASCADE
// );

// -- ============================
// -- Table: account
// -- ============================
// CREATE TABLE "M_ACCOUNT" (
//   id TEXT PRIMARY KEY,
//   account_id TEXT NOT NULL,
//   provider_id TEXT NOT NULL,
//   user_id TEXT NOT NULL REFERENCES "M_USER"(id) ON DELETE CASCADE,
//   access_token TEXT,
//   refresh_token TEXT,
//   id_token TEXT,
//   access_token_expires_at TIMESTAMP,
//   refresh_token_expires_at TIMESTAMP,
//   scope TEXT,
//   password TEXT,
//   created_at TIMESTAMP NOT NULL,
//   updated_at TIMESTAMP NOT NULL
// );

// -- ============================
// -- Table: verification
// -- ============================
// CREATE TABLE "M_VERIFICATION" (
//   id TEXT PRIMARY KEY,
//   identifier TEXT NOT NULL,
//   value TEXT NOT NULL,
//   expires_at TIMESTAMP NOT NULL,
//   created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
//   updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
// );
