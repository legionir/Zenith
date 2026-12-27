import { describe, it, expect } from 'vitest';
import { ZenCLI } from '../src/index';

describe('ZenCLI', () => {
  it('scaffolds a component with normalized tag, class and doc files', () => {
    const out = ZenCLI.scaffoldComponent('Alert Box');
    expect(out.tagName).toBe('zen-alert-box');
    expect(out.className).toBe('ZenAlertBox');
    expect(out.files).toHaveLength(3);
    expect(out.files[0].path).toBe('zenith/components/zen-alert-box.ts');
    expect(out.files[0].content).toContain('export class ZenAlertBox extends ZenBaseElement');
    expect(out.files[0].content).toContain("box.textContent = 'zen-alert-box'");
    expect(out.files[1].path).toBe('src/app/components/custom/zen-alert-box.ts');
    expect(out.files[1].content).toContain("selector: 'app-zen-alert-box-doc'");
    expect(out.files[1].content).toContain("template: '<zen-alert-box></zen-alert-box>'");
    expect(out.files[2].content).toContain("path: 'custom/zen-alert-box'");
  });

  it('keeps an existing zen- prefix and sanitizes punctuation and spaces', () => {
    const out = ZenCLI.scaffoldComponent('  ZEN,Badge  2  ', 'forms');
    expect(out.tagName).toBe('zen-badge-2');
    expect(out.className).toBe('ZenBadge2');
    expect(out.files[1].path).toBe('src/app/components/forms/zen-badge-2.ts');
    expect(out.files[2].content).toContain("path: 'forms/zen-badge-2'");
  });

  it('scaffolds a page with the requested layout and PascalCase class', () => {
    const page = ZenCLI.scaffoldPage('User Profile', 'wide');
    expect(page.path).toBe('src/app/pages/user-profile.page.ts');
    expect(page.content).toContain('export class UserProfilePage {}');
    expect(page.content).toContain("selector: 'app-user-profile-page'");
    expect(page.content).toContain('<zen-page layout="wide" title="UserProfilePage"></zen-page>');
  });

  it('routes runCommand to page/component scaffold helpers with defaults', () => {
    const page = ZenCLI.runCommand(['g:page', 'settings', 'split']);
    expect('path' in page && page.path).toBe('src/app/pages/settings.page.ts');
    expect('content' in page && page.content).toContain('layout="split"');

    const fallback = ZenCLI.runCommand([]);
    expect('files' in fallback && fallback.tagName).toBe('zen-sample');

    const component = ZenCLI.runCommand(['generate:component', 'zen-card']);
    expect('files' in component && component.tagName).toBe('zen-card');
  });
});
