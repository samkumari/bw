# BridgeWay

BridgeWay is a Next.js application.

## Run locally

```bash
npm ci
npm run dev
```

Create a production build with `npm run build`.

## GitHub and Vercel

The source repository is [samkumari/bw](https://github.com/samkumari/bw). Import it into Vercel as a Next.js project with the repository root as the project root and the default build settings. Connect the `main` branch for production deployments. Vercel can then create a deployment for each push.

To publish changes from this project folder:

```bash
git add -A
git commit -m "Describe the change"
git push
```

In VS Code, the equivalent is to stage and commit in Source Control, then select **Sync Changes**. Changes are not published until committed and pushed.

## Current limitation

The contact form is configured for Netlify Forms (`data-netlify="true"`). It needs a form backend migration before submissions will be processed on Vercel.
