# SM Design Engineering – Website

Business website for **SM Design Engineering** (building design, 2D drawings, 3D visualization, interior and exterior design, estimation, structural drafting; all Sri Lanka).

React 18, Vite, React Router, Tailwind CSS and Framer Motion. It builds to static files and is set up for Vercel. Projects are managed in Firebase; there is no other backend.

## Run and build

```bash
cd client
npm install
npm run dev       # http://localhost:5173
npm run build     # output in client/dist
```

## Where to edit content

| To change | Edit |
|---|---|
| Phone, WhatsApp, email, social media links | `client/src/config/constants.js` |
| Portfolio projects | `/admin` on the website |
| Services | `client/src/data/services.js` |
| FAQ | `client/src/data/faqs.js` |
| Menu and footer links | `client/src/data/navigation.js` |
| Page text | `client/src/pages/` |

## Managing projects

Sign in at `/admin` to add, edit and delete projects and their images. Changes are live immediately on the portfolio page, under the matching service and in the home page's latest projects. Photos are resized in the browser before upload. `sitemap.xml` picks up new projects at the next build.

Until Firebase is set up, the site shows the starter projects in `client/src/data/projects.js`.

### Set up Firebase (once)

Use the business owner's Google account so the owner controls the data.

1. Create a project at <https://console.firebase.google.com>.
2. **Firestore Database**: create a database in production mode.
3. **Storage**: click Get started. Firebase requires the pay-as-you-go Blaze plan for Storage; check current free allowances and set a budget alert.
4. **Authentication**: enable the Email/Password provider, then under Users add the owner's email and a strong password. Copy the new user's UID.
5. **Firestore Database > Data**: start a collection named `admins` and add a document whose **Document ID is that UID**. Any field will do, for example `role: "owner"`.
6. **Project settings > General > Your apps**: add a Web app and copy its values into the `VITE_FIREBASE_*` settings below.
7. Publish the access rules from this folder. Accept the prompt that lets Storage rules read Firestore.

   ```bash
   npx firebase-tools login
   npx firebase-tools deploy --only firestore:rules,storage --project YOUR_PROJECT_ID
   ```

8. Rebuild and deploy the site, open `/admin`, sign in and choose **Add starter projects** or add your own.

Do step 8 straight after deploying: once Firebase is configured, the portfolio is empty until projects are added.

To add another administrator, repeat steps 4 and 5. To remove one, delete their `admins` document. An account without that document cannot change anything.

### Test locally without a real Firebase project

Needs Java. Run `npx firebase-tools emulators:start --project demo-sm`, and set `VITE_FIREBASE_EMULATORS=true`, `VITE_FIREBASE_API_KEY=demo`, `VITE_FIREBASE_PROJECT_ID=demo-sm` and `VITE_FIREBASE_STORAGE_BUCKET=demo-sm.appspot.com` in `client/.env.local`. Never set `VITE_FIREBASE_EMULATORS` on the live site.

## Settings

Copy `client/.env.example` to `client/.env`, or set the same variables in the hosting dashboard, then rebuild.

| Variable | Purpose |
|---|---|
| `VITE_SITE_URL` | Site address for `sitemap.xml` (on Vercel, defaults to the production address) |
| `VITE_FORM_ENDPOINT` | Form service that emails enquiries and accepts uploads |
| `VITE_GA_ID` | Google Analytics 4 |
| `VITE_GOOGLE_SITE_VERIFICATION` | Google Search Console |
| `VITE_FIREBASE_*` | `/admin` login, projects and images (see above) |
| `VITE_API_URL` | Optional backend for blog posts and the chat assistant |

Without `VITE_FORM_ENDPOINT`, the enquiry forms open WhatsApp with the details filled in, and visitors attach files in the chat.

Blog posts (`GET /blog`, `GET /blog/slug/:slug`) and chat (`POST /chat`) need a backend. Until one exists, the blog shows an empty message and the chat replies with contact details.
