# Astro + Tina CMS Starter Template

A production-ready template for brochure and marketing websites.

## Features

- **Astro 5**: Lightning-fast performance with a component-based architecture.
- **Tina CMS**: Effortless visual editing with content stored right in your Git repo.
- **Tailwind CSS**: Utility-first styling with a pre-configured theme.
- **TypeScript**: Strict type checking for a better developer experience.
- **SEO Optimized**: Dynamic meta tags, Open Graph support, and optimized images.

## Getting Started

### Prerequisites

- Node.js v20 or v22 (LTS recommended)
- npm

### Installation

```bash
npm install
```

> [!NOTE]
> If you encounter issues starting the Tina dev server, ensure the following peer dependencies are installed:
> `npm install react-dnd react-dnd-html5-backend react react-dom`

### Development

Start the development server with Tina CMS:

```bash
npx tinacms dev -c "npm run dev"
```

The site will be available at `http://localhost:4321` and the Tina admin at `http://localhost:4321/admin`.

### Build

```bash
npm run build
```

The output will be in the `dist/` directory.

## Project Structure

- `src/components/`: Reusable Astro components.
- `src/content/`: Your markdown and JSON content.
- `src/pages/`: Astro routes.
- `tina/`: Tina CMS configuration and collections.

## Deployment

Optimized for deployment on **Vercel**. Connect your GitHub repository to Vercel and it will automatically detect the Astro framework. Ensure you set your `TINA_CLIENT_ID` and `TINA_TOKEN` environment variables.
