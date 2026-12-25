<div align="center">

# BizPulse

### One workspace for the day-to-day of running a business.

Manage sales, inventory, customers, staff, and operations for petrol pumps,
restaurants, retail stores, and service centers.

[Explore features](#what-you-can-do) ·
[Get started](#get-started) ·
[Configure Firebase](#connect-firebase) ·
[Run checks](#development)

![React 19](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white)
![Vite 7](https://img.shields.io/badge/Vite-7-646cff?logo=vite&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-Auth%20%7C%20Firestore-ffca28?logo=firebase&logoColor=black)

</div>

---

## Contents

- [What you can do](#what-you-can-do)
- [Get started](#get-started)
- [Connect Firebase](#connect-firebase)
- [Project layout](#project-layout)
- [Development](#development)
- [Contributing](#contributing)
- [License](#license)

## What you can do

BizPulse brings business-specific workflows together in one responsive React app.
Choose a workspace to see its tailored dashboard and tools.

| Workspace | Workflows |
| --- | --- |
| **Petrol pump** | Fuel sales, stock, pump operations, staff, and reports |
| **Restaurant** | Orders, billing, menu, kitchen stock, tables, and staff |
| **Retail store** | Sales, products, inventory, customers, and analytics |
| **Service center** | Service workflows, bookings, parts, customers, and revenue |

Shared capabilities include Firebase sign-in, business dashboards, reporting,
analytics, theme controls, and a responsive navigation experience.

<details>
<summary><strong>Want to explore without creating an account?</strong></summary>

Start the app locally, then open
[`http://localhost:5173/developer`](http://localhost:5173/developer). Choose a
business workspace and enter its preview. The preview uses browser-local demo
state; Firebase configuration is still required for the app to initialize.

</details>

## Get started

### Requirements

- Node.js **20.19+** or **22.12+**
- npm
- A Firebase project for authentication and Firestore features

### Install and run

```bash
git clone https://github.com/randeeprai0/BizPulse.git
cd BizPulse
npm ci
```

Create a local environment file from the example:

```powershell
# Windows PowerShell
Copy-Item .env.example .env
```

```bash
# macOS, Linux, or Git Bash
cp .env.example .env
```

Add your Firebase web-app configuration to `.env` as described in
[Connect Firebase](#connect-firebase), then start the development server:

```bash
npm run dev
```

Open the local URL printed by Vite (normally
[`http://localhost:5173`](http://localhost:5173)).

## Connect Firebase

1. Create a Firebase project and register a web app.
2. Enable **Email/Password** under Firebase Authentication sign-in providers.
3. Create a Cloud Firestore database.
4. Copy the values from your Firebase web-app configuration into `.env`:

   ```env
   VITE_FIREBASE_API_KEY=your_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   VITE_FIREBASE_APP_ID=your_app_id
   VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id
   ```

5. Review and deploy the repository's Firestore rules before using real data.

The app initializes Firebase from these Vite environment variables in
[`src/firebase.js`](src/firebase.js). Values prefixed with `VITE_` are included
in the client bundle; do not put private server credentials or secrets in them.
Restrict the Firebase API key to the appropriate services and domains in the
Firebase/Google Cloud console. Firestore rules are part of the security
boundary—validate them against your data model before production use.

## Project layout

```text
src/
├── component/    Application screens and shared UI
├── services/     Firebase and business data operations
├── styles/       Component styles
├── utils/        Shared utilities
├── App.jsx       App shell, theme, and auth state
└── firebase.js   Firebase initialization
public/           Static assets
firestore.rules   Firestore access rules
firebase.json     Firebase Hosting and Firestore configuration
```

## Development

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create the production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

Before submitting a change, run the production build:

```bash
npm run build
```

## Contributing

Bug reports and improvements are welcome. For larger changes, open an
[issue](https://github.com/randeeprai0/BizPulse/issues) first to discuss the
approach. For a contribution:

1. Fork the repository and create a focused branch.
2. Make the change and include any relevant tests.
3. Run `npm run build` and the applicable checks.
4. Open a pull request describing the change and verification performed.

## License

No `LICENSE` file is currently included in this repository. Check with the
maintainer before redistributing or using the project under a particular
license.
