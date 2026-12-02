# CarePill Rx

CarePill Rx is a React/Vite medication-routine preview with public marketing
pages and Firebase Authentication for patient account access.

## Local setup

1. Create a Firebase project and register a web app.
2. Enable **Authentication → Email/Password** in Firebase Console.
3. Copy `.env.example` to `.env` and add the Firebase web app configuration.
4. Add `DATABASE_HOST`, `DATABASE_NAME`, `DATABASE_USER`, and
   `DATABASE_PASSWORD` to `.env`. Use the host and database name from your
   MongoDB-compatible connection string. These settings are server-only.
5. Install dependencies with `npm install`.
6. Run `npm run dev` to start the API and Vite development server.

The local app can show its public pages without Firebase configuration. Sign-in
and account creation remain disabled until the required Firebase web app
settings are present.

Required client configuration values are `VITE_FIREBASE_API_KEY`,
`VITE_FIREBASE_AUTH_DOMAIN`, `VITE_FIREBASE_PROJECT_ID`, and
`VITE_FIREBASE_APP_ID` in `.env`. These identify the Firebase web app and are
not database credentials. The API also uses the public project ID to verify
Firebase ID tokens. MongoDB credentials must use unprefixed `DATABASE_*`
variables and must never be exposed as `VITE_*` variables.

## Authentication and data boundaries

- `/` and the marketing content are public.
- `/login` and `/signup` use Firebase email/password authentication.
- `/dashboard` is protected by Firebase's auth-state listener and redirects
  signed-out visitors to sign in.
- New accounts receive a minimal MongoDB `users` profile containing account
  details and a server-assigned `patient` role.
- The role stored in a profile is not an authorization credential. Future
  pharmacist/admin permissions must use trusted server-managed custom claims
  and server-side authorization checks.
- Medication entries and profiles are stored in MongoDB through the
  authenticated API. The server derives the account UID from a verified Firebase
  ID token and scopes every medication operation to that UID.
- Firestore client access is denied by `firestore.rules`; deploy the rules with
  `firebase deploy --only firestore:rules` if Firestore is enabled for this
  project.
- No prescription fulfillment, clinical record workflow, or appointment
  scheduling is implemented.

Firebase Authentication and the MongoDB API do not by themselves establish HIPAA
compliance. This preview has not been evaluated for production clinical use;
do not enter or transmit protected health information.

## MongoDB API

- The React app calls `/api/medications`; it never imports the MongoDB driver or
  receives database credentials.
- `server/db/mongoClient.js` owns the pooled MongoDB client. The MongoDB driver
  monitors the server and reconnects through its normal topology management.
- `server/middleware/requireAuth.js` verifies Firebase ID tokens. The API uses
  the verified UID for ownership; request bodies and query strings cannot choose
  another user's UID.
- The server uses the MongoDB wire-protocol connection string format supplied
  for this project: TLS, load-balanced connections, SCRAM-SHA-256, and disabled
  retryable writes. The endpoint uses port 443.
- Required server variables are `DATABASE_HOST`, `DATABASE_NAME`,
  `DATABASE_USER`, and `DATABASE_PASSWORD`. `VITE_FIREBASE_PROJECT_ID` is
  already required by the client and is also used server-side for token
  verification. Do not add a service-account key or database credentials to
  client environment variables.
- The API validates medication fields, pagination, filters, and sort fields
  before database operations. Every CRUD query uses MongoDB driver filters and
  includes the verified owner UID.
- Medication documents contain `_id`, `ownerUid`, `name`, `dosage`, `type`,
  `frequency`, `notes`, `createdAt`, and `updatedAt`. User profile documents are
  keyed by the verified UID and contain `email`, `displayName`, `role`, and
  timestamps. Validation is applied server-side because MongoDB collections
  are schemaless.
- MongoDB collections are created on first write. The service account needs
  read/write access to the configured database; startup does not require index
  administration privileges.
- Each CRUD request changes one document atomically, so multi-document
  transactions are not needed for the current workflows. Add a MongoDB session
  transaction if a future operation must update multiple documents together.
- The server exits with a clear startup error if required environment values or
  the database connection are unavailable. Run `npm start` to start the API.
  Production hosting must serve the Vite build separately and route `/api` to
  this server; Vite's development proxy is not a production proxy.
- Vercel deployments use `api/[...path].js` to route `/api/*` requests into the
  Express API. Add the required unprefixed database variables and
  `VITE_FIREBASE_PROJECT_ID` (or `GOOGLE_CLOUD_PROJECT`) in the Vercel project's
  Environment Variables settings for each deployment environment, then
  redeploy. Vercel does not read the developer's local `.env` file.
- The project requires Node.js 22.12 or newer for Vite 8 and the server
  runtime. Ensure the Vercel runtime meets this minimum, then redeploy.
- Firebase Admin is kept on the 13.x line because Firebase Admin 14 resolved
  `jwks-rsa` 4 with `jose` 6. The JWKS CommonJS code tried to `require()` the
  ESM-only `jose` package, causing Vercel to exit during function initialization
  with `ERR_REQUIRE_ESM` before Express could handle any route. Firebase Admin
  13.10 resolves `jwks-rsa` 3 and CommonJS-compatible `jose` 4. The Node version
  requirement alone did not fix this dependency-format mismatch.
- Verify a Vercel deployment by requesting `/api/health`; it should return HTTP
  200 with `{"status":"ok","database":"connected"}`. A request to
  `/api/medications` without a Firebase ID token should return HTTP 401, not a
  function error. After signing in, the dashboard's medication request should
  return HTTP 200. For a function failure, use
  `vercel logs --request-id "<request-id>"` and inspect the runtime exception.
- The existing `dataconnect/` configuration describes PostgreSQL Firebase Data
  Connect, not MongoDB. It is retained as legacy configuration but is no longer
  used by the app. No data migration is performed; migrate any existing SQL
  Connect or Firestore profile data separately before retiring those services.

The dashboard uses `useMedications()` for loading, errors, pagination, and CRUD.
It goes through the repository and server API:

```js
import { medicationsRepository } from "./src/services/repositories/medicationsRepository.js";

const page = await medicationsRepository.list({
  limit: 25,
  offset: 0,
  search: "Sample product",
});
const medication = await medicationsRepository.get(page.data[0].id);
const id = await medicationsRepository.create({
  name: "Sample product",
  dosage: "10mg",
  type: "Prescription",
  frequency: "Morning",
  notes: "",
});
await medicationsRepository.update(id, {
  name: "Sample product",
  dosage: "20mg",
  type: "Prescription",
  frequency: "Evening",
  notes: "",
});
await medicationsRepository.delete(id);
```

Direct API example (send a Firebase ID token in the `Authorization` header):

```http
POST /api/medications
Authorization: Bearer <firebase-id-token>
Content-Type: application/json

{"name":"Sample product","dosage":"10mg","type":"Prescription","frequency":"Morning","notes":""}
```

## openFDA adverse events

The Safety Hub fetches drug, food, and device adverse-event reports through
`src/hooks/useAdverseEvents.js` → `src/services/repositories/adverseEventsRepository.js`
→ the endpoint services in `src/services/openfda/`. The repository is the UI
contract; a future database adapter can implement the three category-specific
data-source methods and replace the openFDA source there. The repository keeps
the same four public methods for the UI. No database or synchronization job is
implemented yet.

Copy the optional `VITE_OPENFDA_API_KEY` from `.env.example` into `.env` to
increase the openFDA API quota. If omitted, requests use anonymous access.
Vite `VITE_` variables are included in browser code, so this key is visible to
users and must not be treated as a secret.

Endpoint services are also available for drug labels, drug enforcement reports,
the NDC directory, food enforcement reports, device recalls, 510(k) clearances,
device classification, and device registration/listing. These services do not
replace other mock data or add those datasets to the UI.

The shared event result contains `id`, `type`, `eventDate`, `productName`,
`manufacturer`, `reaction`, `outcome`, and `source`. openFDA food adverse-event
records do not include manufacturer or generic-name fields; manufacturer and
generic-name filters are therefore unavailable for that dataset. The combined
`getAdverseEvents()` method returns a page from each category; its `skip` and
`limit` apply per category, while category-specific methods paginate one
dataset. Drug adverse-event searches also support server-side severity filters
for death reports, serious reports excluding death, non-serious reports, and
unclassified reports using the FDA seriousness fields.

FDA adverse-event reports are passive reports, may be incomplete or
unverified, and do not establish that a product caused a reaction or indicate
how often an event occurs. They must not be used to make treatment decisions.

## Commands

- `npm run dev` — start the development server
- `npm run lint` — run ESLint
- `npm run build` — create a production build
