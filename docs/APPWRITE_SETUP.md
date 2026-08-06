# Appwrite setup

The app runs fine without this — pages fall back to the mock data in `src/data/mock*.ts`.
Follow this to make it live.

## 1. Create a project

1. Sign in at [cloud.appwrite.io](https://cloud.appwrite.io) (or your self-hosted instance).
2. Create a new project. Copy its **Project ID**.
3. Under **Settings → Domains** (or **Auth → Web platforms** on older console versions), add:
   - `localhost` (any port) for local dev
   - your Vercel domain(s) once deployed — required, Appwrite rejects requests from unregistered origins.
4. Under **Auth → Settings**, enable the **Email/Password** method.
5. Under **Settings → API keys**, create a server key with `databases.write` scope (used only by the seed script — never expose this in the client).

## 2. Create the database

Create a database, then six collections with these exact IDs, attributes, and permissions. Collection-level **Permissions** are set under each collection's **Settings** tab.

### `studios`
Permissions: `read: users`.

| Attribute | Type | Required |
|---|---|---|
| name | string (255) | yes |
| tagline | string (500) | no |
| status | enum: active, paused, archived | yes |
| currentStage | enum: discover, validate, launch, scale | yes |
| ownerId | string (36) | yes |
| memberIds | string (36), array | no |

Index: key index on `ownerId`.

### `stages`
Permissions: `read: users`.

| Attribute | Type | Required |
|---|---|---|
| studioId | string (36) | yes |
| stageSlug | enum: discover, validate, launch, scale | yes |
| state | enum: completed, active, upcoming, locked | yes |
| confidencePercent | integer | no |
| headline | string (255) | no |
| gateSummaryText | string (2000) | no |
| gateSummaryFlag | string (2000) | no |
| criteriaMetCount | integer | no |
| criteriaTotalCount | integer | no |
| falsifiableMet | integer | no |
| falsifiableTotal | integer | no |
| demandData | string (5000) | no |
| nextStepTitle | string (255) | no |
| nextStepDescription | string (1000) | no |
| nextStepEstimatedTime | string (50) | no |
| nextStepIconKey | string (50) | no |
| railNote | string (500) | no |
| knowns | string (255), array | no |
| unknowns | string (255), array | no |

Index: key index on `studioId`. When creating documents, set the document `$id` explicitly to `${studioId}__${stageSlug}` (e.g. `fish-planner__validate`) instead of an auto ID — the app reads stages by that deterministic ID.

### `gate_criteria`
Permissions: `read: users`.

| Attribute | Type | Required |
|---|---|---|
| stageId | string (36) | yes |
| category | enum: measured, foundation | yes |
| title | string (255) | yes |
| description | string (1000) | yes |
| weight | integer | yes |
| checked | boolean | yes |
| active | boolean | no |
| preRegistered | boolean | no |
| statusLabel | string (50) | yes |
| statusTone | enum: positive, neutral, warning | yes |
| score | double | yes |
| scoreMax | double | yes |
| scoreTone | enum: forest, charcoal | no |
| sortOrder | integer | no |

Index: key index on `stageId`.

### `evidence`
Permissions: `read: users`.

| Attribute | Type | Required |
|---|---|---|
| studioId | string (36) | yes |
| stageId | string (36) | no |
| label | string (100) | yes |
| value | string (50) | yes |
| sub | string (100) | no |
| kind | string (50) | no |
| sortOrder | integer | no |

Indexes: key indexes on `studioId` and `stageId`.

### `notes`
Permissions: `read: users`, `create: users` (document-level permissions set per-document — see below).

| Attribute | Type | Required |
|---|---|---|
| studioId | string (36) | yes |
| stageId | string (36) | no |
| authorId | string (36) | yes |
| authorName | string (100) | yes |
| body | string (2000) | yes |

Indexes: key indexes on `studioId` and `stageId`. When a client creates a note, it must set document permissions `read: users`, `update: user:<authorId>`, `delete: user:<authorId>` so only the author can edit/delete it.

### `library_items`
Permissions: `read: users`.

| Attribute | Type | Required |
|---|---|---|
| type | enum: method, template, case_study, article, playbook | yes |
| title | string (255) | yes |
| description | string (1000) | yes |
| iconKey | string (50) | no |
| tags | string (50), array | no |
| recommendedStages | string (20), array | no |
| sortOrder | integer | no |

Indexes: key index on `type`, key index on `recommendedStages`.

## 3. Configure the app

```sh
cp .env.example .env.local
```

Fill in `VITE_APPWRITE_ENDPOINT` (usually `https://cloud.appwrite.io/v1`), `VITE_APPWRITE_PROJECT_ID`, and `APPWRITE_API_KEY` (the server key from step 1.5 — only needed for seeding, never shipped to the client).

## 4. Seed it

```sh
npm run seed
```

Loads `src/data/mockStudios.ts` and `src/data/mockLibrary.ts` into the collections above using the server API key. Safe to re-run — it upserts by the same deterministic IDs the app expects.

## 5. In Vercel

Add `VITE_APPWRITE_ENDPOINT`, `VITE_APPWRITE_PROJECT_ID`, `VITE_APPWRITE_DATABASE_ID` as project environment variables (Production + Preview). Add your `*.vercel.app` domain (and any custom domain) to the project's allowed Web platforms in the Appwrite console — requests from unregistered origins are rejected.
