import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
// Workspace root: contains node_modules (next, react) and framework-demos/shared.
const workspaceRoot = resolve(here, '..', '..');

/** @type {import('next').NextConfig} */
const nextConfig = {
  outputFileTracingRoot: workspaceRoot,
  turbopack: { root: workspaceRoot },
  experimental: { externalDir: true },
};

export default nextConfig;
