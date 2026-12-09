# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests\phase2-verification.spec.ts >> CampusConnect Phase 2 Verification >> Acceptance Criterion 4: Clear Concept-Under-Development Disclosure >> Hero discovery preview panel contains concept preview notice
- Location: tests\phase2-verification.spec.ts:232:9

# Error details

```
Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost:3002/
Call log:
  - navigating to "http://localhost:3002/", waiting until "networkidle"

```

# Test source

```ts
  1   | import { test, expect } from '@playwright/test';
  2   | 
  3   | test.describe('CampusConnect Phase 2 Verification', () => {
  4   |   test.beforeEach(async ({ page }) => {
> 5   |     await page.goto('http://localhost:3002', { waitUntil: 'networkidle' });
      |                ^ Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost:3002/
  6   |   });
  7   | 
  8   |   test.describe('Acceptance Criterion 1: All Required Sections Exist', () => {
  9   |     const sections = [
  10  |       { id: 'navigation', name: 'Navigation', selector: 'header[role="banner"]' },
  11  |       { id: 'hero', name: 'Hero', selector: 'section[aria-labelledby="hero-heading"]' },
  12  |       { id: 'discover', name: 'Discovery Preview', selector: '#discover' },
  13  |       { id: 'how-it-works', name: 'How It Works', selector: '#how-it-works' },
  14  |       { id: 'features', name: 'Features', selector: '#features' },
  15  |       { id: 'interest', name: 'Interest CTA', selector: '#interest' },
  16  |       { id: 'faq', name: 'FAQ', selector: '#faq' },
  17  |       { id: 'footer', name: 'Footer', selector: 'footer[role="contentinfo"]' },
  18  |     ];
  19  | 
  20  |     for (const section of sections) {
  21  |       test(`${section.name} section is rendered`, async ({ page }) => {
  22  |         const element = page.locator(section.selector);
  23  |         await expect(element).toBeVisible();
  24  |       });
  25  |     }
  26  | 
  27  |     test('All sections have unique IDs', async ({ page }) => {
  28  |       const sectionIds = ['discover', 'how-it-works', 'features', 'interest', 'faq'];
  29  |       for (const id of sectionIds) {
  30  |         const elements = page.locator(`#${id}`);
  31  |         await expect(elements).toHaveCount(1);
  32  |       }
  33  |     });
  34  | 
  35  |     test('Navigation and footer links point to valid sections', async ({ page }) => {
  36  |       const navLinks = [
  37  |         { text: 'Discover', href: '#discover' },
  38  |         { text: 'How It Works', href: '#how-it-works' },
  39  |         { text: 'Features', href: '#features' },
  40  |         { text: 'FAQ', href: '#faq' },
  41  |         { text: 'Get Early Access', href: '#interest' },
  42  |       ];
  43  | 
  44  |       for (const link of navLinks) {
  45  |         const footerLink = page.locator(`footer a[href="${link.href}"]`).first();
  46  |         if (await footerLink.count() > 0) {
  47  |           await expect(footerLink).toBeVisible();
  48  |         }
  49  |       }
  50  |     });
  51  |   });
  52  | 
  53  |   test.describe('Acceptance Criterion 2: Responsive Design Without Horizontal Overflow', () => {
  54  |     const viewports = [
  55  |       { name: 'Small phone', width: 320, height: 700 },
  56  |       { name: 'Phone', width: 375, height: 812 },
  57  |       { name: 'Modern phone', width: 390, height: 844 },
  58  |       { name: 'Large phone', width: 430, height: 932 },
  59  |       { name: 'Tablet', width: 768, height: 1024 },
  60  |       { name: 'Small laptop', width: 1024, height: 768 },
  61  |       { name: 'Desktop', width: 1280, height: 800 },
  62  |       { name: 'Large desktop', width: 1440, height: 900 },
  63  |     ];
  64  | 
  65  |     for (const viewport of viewports) {
  66  |       test(`No horizontal overflow at ${viewport.name} (${viewport.width}px)`, async ({ page }) => {
  67  |         await page.setViewportSize({ width: viewport.width, height: viewport.height });
  68  |         await page.waitForTimeout(500); // Allow layout to settle
  69  | 
  70  |         const hasHorizontalOverflow = await page.evaluate(() => {
  71  |           return document.documentElement.scrollWidth > document.documentElement.clientWidth;
  72  |         });
  73  | 
  74  |         expect(hasHorizontalOverflow).toBe(false);
  75  |       });
  76  |     }
  77  | 
  78  |     test('Navigation is usable on mobile', async ({ page }) => {
  79  |       await page.setViewportSize({ width: 375, height: 812 });
  80  |       await page.waitForTimeout(500);
  81  | 
  82  |       const mobileMenuButton = page.locator('button[aria-controls="mobile-menu"]');
  83  |       await expect(mobileMenuButton).toBeVisible();
  84  | 
  85  |       await mobileMenuButton.click();
  86  |       await page.waitForTimeout(300);
  87  | 
  88  |       const mobileMenu = page.locator('#mobile-menu');
  89  |       await expect(mobileMenu).toBeVisible();
  90  | 
  91  |       const mobileLinks = mobileMenu.locator('a');
  92  |       await expect(mobileLinks.first()).toBeVisible();
  93  |     });
  94  |   });
  95  | 
  96  |   test.describe('Acceptance Criterion 3: Navigation and CTA Links Work', () => {
  97  |     test('Hero CTA "Explore the Experience" scrolls to Discover section', async ({ page }) => {
  98  |       const cta = page.locator('button:has-text("Explore the Experience")');
  99  |       await expect(cta).toBeVisible();
  100 |       await cta.click();
  101 |       await page.waitForTimeout(500);
  102 | 
  103 |       const discoverSection = page.locator('#discover');
  104 |       await expect(discoverSection).toBeInViewport();
  105 |     });
```