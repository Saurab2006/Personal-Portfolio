<<<<<<< HEAD
=======
# Saurabh Kumar Yadav Portfolio

A responsive React and Vite portfolio with a Node contact endpoint. The site includes a lazy loaded scroll-controlled Three.js camera scene, a project gallery with deep links, and a downloadable CV.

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

The contact tests use a local provider stub and do not send email. Browser checks cover navigation, responsive layouts, project filters and dialogs, the CV download, the scroll-controlled camera scene and contact feedback.

## Content

Profile, skills, timeline and project details are in `src/data.js`. The CV and portrait come from the supplied resume. The Civicदृष्टि image is a capture of its public deployment. The ReportScan image is a capture of the local frontend, which uses the name SwasthaScan. The hospital image includes a capture of its registration interface. Student counselling, banking and elemental hands use labeled concept artwork. The Student Counselling Management System is documented in the CV and has no public repository link listed. No dates, awards or proficiency percentages have been added.
>>>>>>> 967f1da (Fixing moment of camera)



## Camera scene

The opening uses the supplied portrait artwork on a depth-displaced surface. Scrolling turns and pans the artwork before transitioning into a stylized 3D rear view of the seated figure and laptop. Hair texture comes from the supplied artwork. The body is an artistic approximation using a posed MakeHuman base mesh. A single frontal portrait cannot supply an accurate full 3D likeness or unseen side views. Reduced-motion visitors see the static opening.

The CC0 mesh source and attribution are recorded in `public/assets/figure-attribution.md`. To regenerate the posed geometry, run `python scripts/build-figure.py`. An optional argument can point to a local copy of the MakeHuman base OBJ.
