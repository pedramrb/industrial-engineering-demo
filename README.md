# Industrial Engineering Website Demo

An interactive Persian (RTL) industrial engineering website prototype built with **React, TypeScript, Vite, and GSAP**. The project demonstrates responsive corporate website design, reusable UI components, interactive catalogs, and animated user experiences. A standalone Django backend scaffold provides a starting point for future API integration.

> **Portfolio demo:** All organization identities, project records, statistics, certificates, partners, contact information, questions, and downloadable profiles are fictional. The illustrations are original placeholders; no client photos or documents are included. Demonstration forms do not transmit or persist personal data.

## Screenshots

### Desktop Landing Page

![Desktop landing page](docs/home-preview-1.png)

### Homepage Sections

<table>
  <tr>
    <td width="50%" align="center">
      <img src="docs/home-preview-2.png" alt="Company overview" width="100%">
      <p><strong>Company Overview</strong></p>
    </td>
    <td width="50%" align="center">
      <img src="docs/home-preview-3.png" alt="Animated statistics" width="100%">
      <p><strong>Animated Statistics</strong></p>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="docs/home-preview-4.png" alt="Certificates and partners" width="100%">
      <p><strong>Certificates and Partners</strong></p>
    </td>
    <td width="50%" align="center">
      <img src="docs/home-preview-5.png" alt="Consultation call to action" width="100%">
      <p><strong>Consultation Call to Action</strong></p>
    </td>
  </tr>
  <tr>
    <td colspan="2" align="center">
      <img src="docs/home-preview-6.png" alt="Website footer" width="75%">
      <p><strong>Footer and Navigation</strong></p>
    </td>
  </tr>
</table>

### Services and Activities

<table>
  <tr>
    <td width="50%" align="center">
      <img src="docs/activities-1.png" alt="Service catalog" width="100%">
      <p><strong>Interactive Service Catalog</strong></p>
    </td>
    <td width="50%" align="center">
      <img src="docs/activities-2.png" alt="Service details" width="100%">
      <p><strong>Service Detail Dialog</strong></p>
    </td>
  </tr>
</table>

### Project Management Interface

<table>
  <tr>
    <td width="50%" align="center">
      <img src="docs/projects.png" alt="Project catalog" width="100%">
      <p><strong>Completed and Ongoing Projects</strong></p>
    </td>
    <td width="50%" align="center">
      <img src="docs/project-detail.png" alt="Project details" width="100%">
      <p><strong>Interactive Project Details</strong></p>
    </td>
  </tr>
</table>

### Interactive Gallery and FAQ

<table>
  <tr>
    <td width="50%" align="center">
      <img src="docs/gallery.png" alt="Interactive image gallery" width="100%">
      <p><strong>Interactive Image Gallery</strong></p>
    </td>
    <td width="50%" align="center">
      <img src="docs/faq.png" alt="FAQ interface" width="100%">
      <p><strong>Questions and Answers</strong></p>
    </td>
  </tr>
</table>

### Demonstration Forms

<table>
  <tr>
    <td width="50%" align="center">
      <img src="docs/consultation.png" alt="Consultation form" width="100%">
      <p><strong>Consultation Dialog</strong></p>
    </td>
    <td width="50%" align="center">
      <img src="docs/recruitment.png" alt="Recruitment form" width="100%">
      <p><strong>Recruitment Dialog</strong></p>
    </td>
  </tr>
</table>

### Responsive Mobile Design

<p align="center">
  <img src="docs/mobile-view.png" width="300" alt="Responsive mobile interface">
</p>

<p align="center">
  <strong>Mobile-Optimized RTL Layout</strong>
</p>

---

## Features

- Fully responsive Persian right-to-left (RTL) interface.
- Animated landing page with a GSAP-powered hero slider.
- Scroll-triggered animations and dynamic statistics.
- Interactive activity cards with flip animations.
- Service detail dialogs.
- Completed and ongoing project catalogs.
- Project detail views with keyboard navigation.
- Interactive gallery with continuous carousels.
- Drag-and-drop image selection and central preview.
- FAQ cards with expandable answers.
- Demonstration consultation and recruitment forms.
- Downloadable sample company profiles.
- Reusable vertical and 3D carousel components.
- Responsive desktop and mobile navigation.

## Tech Stack

| Layer | Technologies |
| --- | --- |
| Frontend | React 19, TypeScript 5.9, Vite 7 |
| Routing | React Router 7 |
| Animation | GSAP, CSS Animations, RequestAnimationFrame |
| Styling | CSS3, Responsive Design, RTL Layout |
| Backend Scaffold | Python 3.12+, Django 6.0 |
| Database | SQLite (created locally) |
| Code Quality | ESLint, TypeScript |
| CI | GitHub Actions |
| Version Control | Git and GitHub |

The frontend is independently runnable. The Django scaffold exposes the standard admin interface only. Custom API endpoints, application-level user accounts, email integrations, and real file upload services are not implemented in this demo.

Local Django admin accounts can be created for development purposes.

## Repository Structure

```text
industrial-engineering-demo/
│
├── FrontEnd/
│   ├── public/
│   │   ├── files/
│   │   └── images/demo/
│   │
│   ├── src/
│   │   ├── components/
│   │   ├── data/
│   │   ├── homeModals/
│   │   ├── types/
│   │   └── App.tsx
│   │
│   ├── package.json
│   └── package-lock.json
│
├── BackEnd/
│   ├── config/
│   ├── core/
│   ├── .env.example
│   ├── manage.py
│   └── requirements.txt
│
├── docs/
│   ├── home-preview-1.png
│   ├── home-preview-2.png
│   ├── home-preview-3.png
│   ├── home-preview-4.png
│   ├── home-preview-5.png
│   ├── home-preview-6.png
│   ├── activities-1.png
│   ├── activities-2.png
│   ├── projects.png
│   ├── project-detail.png
│   ├── gallery.png
│   ├── faq.png
│   ├── consultation.png
│   ├── recruitment.png
│   └── mobile-view.png
│
├── scripts/
├── .github/workflows/ci.yml
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

Before running the project, make sure the following tools are installed:

- Node.js 22.12+ or a compatible newer version
- npm
- Python 3.12+ (optional, for the Django scaffold)
- Git

### Clone the Repository

```bash
git clone https://github.com/pedramrb/industrial-engineering-demo.git
cd industrial-engineering-demo
```

### Run the Frontend

From the repository root:

```bash
cd FrontEnd
npm ci
npm run dev
```

Open the application in your browser:

```text
http://localhost:5173
```

### Application Routes

| Route | Description |
| --- | --- |
| `/` | Landing page and demonstration dialogs |
| `/activities` | Industrial service catalog |
| `/projects` | Completed and ongoing projects |
| `/gallery` | Interactive image gallery |
| `/questions` | FAQ and demonstration question form |

### Code Quality and Production Build

From the `FrontEnd` directory:

```bash
npm run lint
npm run build
npm run preview
```

The production build is generated in:

```text
FrontEnd/dist/
```

To deploy the frontend to a web host, configure a history fallback to `index.html` for client-side routing. GitHub Pages project hosting may also require base-path and routing changes.

## Run the Optional Django Backend

The backend is a standalone Django scaffold intended for future development.

### Windows (PowerShell)

From the repository root:

```powershell
cd BackEnd
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
$env:DJANGO_DEBUG = "true"
python manage.py migrate
python manage.py runserver
```

### macOS / Linux

```bash
cd BackEnd
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
export DJANGO_DEBUG=true
python manage.py migrate
python manage.py runserver
```

### Django Admin Panel

The Django admin interface is available at:

```text
http://127.0.0.1:8000/admin/
```

To create a local administrator account:

```bash
python manage.py createsuperuser
```

No administrator accounts or database files are distributed with this repository.

### Environment Variables

| Variable | Development | Deployment |
| --- | --- | --- |
| `DJANGO_DEBUG` | `true` | `false` (default) |
| `DJANGO_SECRET_KEY` | Optional temporary key | Required private key |
| `DJANGO_ALLOWED_HOSTS` | Localhost by default | Required hostnames |

The `.env.example` file documents the accepted environment variables. Django does not automatically load this file.

Environment variables must be configured in the terminal or deployment environment.

Set `DJANGO_DEBUG=true`, or its PowerShell equivalent, in each new terminal before starting Django for local development.

Production deployment requires additional configuration for security, HTTPS, static files, databases, and deployment infrastructure.

## Architecture and Code Organization

The project follows a component-based frontend architecture.

### UI Components

Reusable components are organized by feature and include cards, dialogs, navigation components, carousels, and animation logic.

### Data Management

Typed fictional project records and example company data are stored separately under:

```text
FrontEnd/src/data/
```

This structure allows the content to be replaced without modifying layout components.

### Type Safety

Shared TypeScript types define the data expected by project cards, activity cards, and other UI components.

### Animation

GSAP, CSS animations, and `requestAnimationFrame` are used to create interactive transitions, continuous carousels, and scroll-based effects.

### Modal Management

Modal components handle keyboard events and scrolling, with appropriate cleanup when the components are closed or unmounted.

## Security and Public-Release Safeguards

This repository is prepared for public portfolio use.

- Original client documents and identifiers have been removed.
- Company identity and project data have been anonymized.
- No real client database is included.
- No hard-coded Django secret key is included.
- Sensitive backend settings use environment variables.
- Original client photographs have been replaced with illustrative placeholders.
- Forms do not transmit or persist personal data.
- Dependency directories and generated build output are excluded.
- Environment files and local databases are excluded by `.gitignore`.

A basic public-release validation script is included:

```bash
python scripts/check_public_release.py
```

This script provides a basic hygiene check and is not a substitute for a complete security or intellectual property review.

## Testing and Validation

### Frontend

```bash
cd FrontEnd
npm ci
npm run lint
npm run build
```

### Backend

From the `BackEnd` directory, activate the virtual environment and configure `DJANGO_DEBUG=true`.

Then run:

```bash
python manage.py check
```

The repository also includes a GitHub Actions CI workflow for build, lint, and Django checks.

## Troubleshooting

| Issue | Solution |
| --- | --- |
| `npm run dev` reports a missing script | Run npm commands from `FrontEnd/`. |
| `crypto.hash is not a function` | Upgrade Node.js to a compatible version. |
| npm uses an older Node.js installation | Check `where.exe node` and `where.exe npm` for conflicting installations. |
| Django requires `DJANGO_SECRET_KEY` | Set the development environment variable `DJANGO_DEBUG=true`. |
| Django root URL returns 404 | Use `/admin/` or open the independent frontend. |

On Windows, if multiple Node.js installations are present, Vite can temporarily be started directly using the compatible Node.js version:

```powershell
node .\node_modules\vite\bin\vite.js
```

Run the above command from the `FrontEnd` directory.

## Future Improvements

Potential improvements include:

- Django REST API integration.
- Database-driven project and activity management.
- Dynamic content management system.
- Authentication and authorization workflows.
- Functional consultation and recruitment services.
- Multilingual support.
- Performance optimization.
- Expanded automated testing.
- Comprehensive accessibility auditing.
- Production deployment configuration.

## Project Status

This project is an anonymized frontend portfolio prototype with a standalone Django backend scaffold.

It demonstrates frontend development, reusable component architecture, responsive UI design, RTL localization, interactive animations, and basic backend project organization.

It is not a production-ready full-stack service.

## License

No open-source license is currently declared.

Public visibility does not grant permission to reuse, modify, or redistribute the project. A license should only be selected after confirming the necessary source-code and asset rights.