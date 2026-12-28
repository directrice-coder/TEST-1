import path from 'path';
import { build } from 'esbuild';
import type { Course } from './courses';

const JSX_ENTRY = `
import '@tailwindcss/browser';
import { createRoot } from 'react-dom/client';
import Course from 'course';
createRoot(document.getElementById('root')).render(<Course />);
`;

function escapeHtml(text: string) {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;');
}

function wrapDocument(title: string, body: string) {
  return `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(title)}</title>
<style>body { margin: 0; padding: 24px; font-family: system-ui, sans-serif; }</style>
</head>
<body>
${body}
</body>
</html>`;
}

async function compileJsx(source: string) {
  const resolveDir = path.join(process.cwd(), 'courses');
  const result = await build({
    stdin: { contents: JSX_ENTRY, loader: 'jsx', resolveDir },
    bundle: true,
    write: false,
    minify: true,
    format: 'iife',
    jsx: 'automatic',
    logLevel: 'silent',
    define: { 'process.env.NODE_ENV': '"production"' },
    plugins: [
      {
        name: 'course',
        setup(pluginBuild) {
          pluginBuild.onResolve({ filter: /^course$/ }, () => ({ path: 'cours.jsx', namespace: 'course' }));
          pluginBuild.onLoad({ filter: /.*/, namespace: 'course' }, () => ({
            contents: source,
            loader: 'jsx',
            resolveDir,
          }));
        },
      },
    ],
  });
  return result.outputFiles[0].text;
}

export async function renderCourseDocument(course: Course): Promise<string> {
  if (course.type === 'html') {
    const isFullDocument = /<html[\s>]|<!doctype/i.test(course.content);
    return isFullDocument ? course.content.trimStart() : wrapDocument(course.title, course.content);
  }

  try {
    const script = await compileJsx(course.content);
    return wrapDocument(course.title, `<div id="root"></div>\n<script>${script}</script>`);
  } catch (error) {
    // A broken course must not prevent the rest of the site from building.
    const message = error instanceof Error ? error.message : String(error);
    console.error(`Cours "${course.id}" : ${message}`);
    return wrapDocument(
      course.title,
      `<h2>Ce cours contient une erreur</h2>\n<pre style="white-space: pre-wrap">${escapeHtml(message)}</pre>`
    );
  }
}
