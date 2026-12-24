# Saurabh Kumar Yadav Portfolio

A responsive React and Vite portfolio with a Node contact endpoint. The site includes an optional lazy loaded Three.js view, a project gallery with deep links, and a downloadable CV.

## Local development

Use Node.js 22.9 or newer and npm.

```bash
npm install
npm run dev
```

Open the local address printed by Vite. The contact endpoint is available through the Vite development server.

## Contact email

Copy `.env.example` to `.env` and configure these server side values.

```text
RESEND_API_KEY=your_resend_api_key
CONTACT_FROM_EMAIL=Portfolio <portfolio@your-verified-domain.com>
CONTACT_TO_EMAIL=saurabyada13@gmail.com
PORT=3000
```

Use a sender address on a domain verified with Resend. The key stays on the server. Without the configuration, the form reports that it is unavailable and visitors can use the direct email link. The form validates fields, includes a hidden spam trap and limits repeat submissions from the same address for 30 seconds in the running process.

## Production

```bash
npm run build
npm start
```

The Node server serves the built site and contact endpoint on `PORT`, defaulting to 3000. Deploy the Node server with the environment variables above. A static only host needs a separately deployed contact endpoint and routing for `/api/contact`.

## Checks

```bash
npm test
npm run build
```

The contact tests use a local provider stub and do not send email. Browser checks cover navigation, responsive layouts, project filters and dialogs, the CV download, the 3D view and contact feedback.

## Content

Profile, skills, timeline and project details are in `src/data.js`. The CV and portrait come from the supplied resume. The Civicदृष्टि image is a capture of its public deployment. The ReportScan image is a capture of the local frontend, which uses the name SwasthaScan. Other project thumbnails are labeled illustrations. The Student Counselling Management System is documented in the CV and has no public repository link listed. No dates, awards or proficiency percentages have been added.

