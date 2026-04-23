// The schema.ts defines your tables in TypeScript. 
//"db:generate" — reads your schema.ts and writes a .sql file describing what tables to create. You run this whenever you change the schema.
//"db:migrate" — takes that .sql file and actually runs it against your PostgreSQL database, creating the tables.
//"db:studio" — opens a browser-based UI where you can visually browse your database tables and rows. Useful for debugging.
import {
    uuid,
    pgTable,
    varchar,
    text,
    boolean,
    timestamp,
} from "drizzle-orm/pg-core"

// ─────────────────────────────────────────────────────────────────────────────
// USERS TABLE
// Stores the people who log in through this auth server.
// ─────────────────────────────────────────────────────────────────────────────

export const usersTable = pgTable("users",{
    id:uuid("id").primaryKey().defaultRandom(),

    firstName : varchar("first_name",{length:25}),
    lastName: varchar("last_name",{length:25}),

    profileImageURL: text("profile_image_url"),

    email : varchar("email",{length:322}).notNull().unique(),
    emailVerified: boolean("email_verified").default(false).notNull(),

    password: varchar("password",{length:66}),
    salt: text("salt"),

    createdAt : timestamp("created_at").defaultNow().notNull(),
    updatedAt : timestamp("updated_at").$onUpdate(()=>new Date()),
})

// CLIENTS TABLE  
// Stores the applications that register with this auth server.
// When abc.com wants to use "Login with MyAuth", they register here and
// get a client_id and client_secret — exactly like registering in
// Google Cloud Console.

export const clientsTable = pgTable("clients",{
    id : uuid("id").primaryKey().defaultRandom(),

    name:varchar("name",{length:100}).notNull(),
    appUrl : text("app_url"),
    clientId : varchar("client_id",{length:100}).notNull().unique(),
    clientSecret : text("client_secret").notNull(),
    redirectUris : text("redirect_uris").notNull(),
    createdAt : timestamp("created_at").defaultNow().notNull(),
    
})

// ─────────────────────────────────────────────────────────────────────────────
// AUTH CODES TABLE 
// Short-lived, one-time codes issued after a user logs in.
// The client's backend exchanges this code + client_secret for real tokens.
// ─────────────────────────────────────────────────────────────────────────────

export const authCodesTable = pgTable("auth_codes",{

    id:uuid("id").primaryKey().notNull(),

    code:varchar("code",{length:128}).notNull().unique(),

    userId : uuid("user_id")
        .notNull()
        .references(() => usersTable.id,{onDelete:"cascade"}),
    
        clientId : varchar("client_id",{length:100}).notNull(),

        redirectUri : text("redirect_uri").notNull(),

        scopes:text("scopes").notNull().default("openid"),

        expiresAt : timestamp("expires_at").notNull(),

        usedAt:timestamp("used_at"),

        createdAt:timestamp("created_at").defaultNow().notNull(),
})

// ─────────────────────────────────────────────────────────────────────────────
// REFRESH TOKENS TABLE  
// Long-lived opaque strings the client uses to get new access tokens
// without asking the user to log in again.
// ─────────────────────────────────────────────────────────────────────────────

export const refreshTokensTable = pgTable("refresh_tokens",{

    id:uuid("id").primaryKey().defaultRandom(),

    token: text("token").notNull().unique(),

    userId : uuid("user_id")
        .notNull()
        .references(()=>usersTable.id,{onDelete:"cascade"}),

    clientId : varchar("client_id",{length:100}).notNull(),

    scopes: text("scopes").notNull().default("openid"),

    expiresAt: timestamp("expires_at").notNull(),

    revokedAt: timestamp("revoked_at"),

    createdAt: timestamp("created_at").defaultNow().notNull(),
})

export type User = typeof usersTable.$inferSelect;
export type Client = typeof clientsTable.$inferSelect;
export type AuthCode = typeof authCodesTable.$inferSelect;
export type RefreshToken = typeof refreshTokensTable.$inferSelect;

