# News Media Frontend

A React-based web application repository for the news media project. The frontend uses Vite for development and bundling, React Router for navigation, Axios for HTTP requests and Tailwind CSS for styling.

## Technology stack

| Area | Technology |
| :--- | :--- |
| UI | React |
| Build tooling | Vite |
| Routing | React Router |
| HTTP client | Axios |
| Styling | Tailwind CSS |
| Static analysis | ESLint |

## Project layout

- `src/components/` — UI components
- `src/pages/` — page-level components
- `src/assets/` — application assets
- `src/App.jsx` and `src/main.jsx` — application entry and composition

## Local development

Install a Node.js version supported by the dependencies, then run:

```bash
npm ci
npm run dev
```

Use the local URL printed by Vite. Review the API configuration in the source before connecting to a backend.

## Build and validation

```bash
npm run lint
npm run build
npm run preview
```

Preview is intended for local build verification, not as a production web server.

## Integration

The related [News Media Backend](https://github.com/kophyo-devops/news_backend) provides the API service. Check API URLs, CORS policy and environment-specific settings before deployment.

## Security and status

Do not embed credentials or private API keys in frontend code. Review dependency vulnerabilities and configure HTTPS and server-side authorization for real deployments. Production readiness and test results have not been independently verified.
