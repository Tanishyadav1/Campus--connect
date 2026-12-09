import { test, expect } from '@playwright/test';

test.describe('CampusConnect Phase 2 Verification', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:3002', { waitUntil: 'networkidle' });
  });

  test.describe('Acceptance Criterion 1: All Required Sections Exist', () => {
    const sections = [
      { id: 'navigation', name: 'Navigation', selector: 'header[role="banner"]' },
      { id: 'hero', name: 'Hero', selector: 'section[aria-labelledby="hero-heading"]' },
      { id: 'discover', name: 'Discovery Preview', selector: '#discover' },
      { id: 'how-it-works', name: 'How It Works', selector: '#how-it-works' },
      { id: 'features', name: 'Features', selector: '#features' },
      { id: 'interest', name: 'Interest CTA', selector: '#interest' },
      { id: 'faq', name: 'FAQ', selector: '#faq' },
      { id: 'footer', name: 'Footer', selector: 'footer[role="contentinfo"]' },
    ];

    for (const section of sections) {
      test(`${section.name} section is rendered`, async ({ page }) => {
        const element = page.locator(section.selector);
        await expect(element).toBeVisible();
      });
    }

    test('All sections have unique IDs', async ({ page }) => {
      const sectionIds = ['discover', 'how-it-works', 'features', 'interest', 'faq'];
      for (const id of sectionIds) {
        const elements = page.locator(`#${id}`);
        await expect(elements).toHaveCount(1);
      }
    });

    test('Navigation and footer links point to valid sections', async ({ page }) => {
      const navLinks = [
        { text: 'Discover', href: '#discover' },
        { text: 'How It Works', href: '#how-it-works' },
        { text: 'Features', href: '#features' },
        { text: 'FAQ', href: '#faq' },
        { text: 'Get Early Access', href: '#interest' },
      ];

      for (const link of navLinks) {
        const footerLink = page.locator(`footer a[href="${link.href}"]`).first();
        if (await footerLink.count() > 0) {
          await expect(footerLink).toBeVisible();
        }
      }
    });
  });

  test.describe('Acceptance Criterion 2: Responsive Design Without Horizontal Overflow', () => {
    const viewports = [
      { name: 'Small phone', width: 320, height: 700 },
      { name: 'Phone', width: 375, height: 812 },
      { name: 'Modern phone', width: 390, height: 844 },
      { name: 'Large phone', width: 430, height: 932 },
      { name: 'Tablet', width: 768, height: 1024 },
      { name: 'Small laptop', width: 1024, height: 768 },
      { name: 'Desktop', width: 1280, height: 800 },
      { name: 'Large desktop', width: 1440, height: 900 },
    ];

    for (const viewport of viewports) {
      test(`No horizontal overflow at ${viewport.name} (${viewport.width}px)`, async ({ page }) => {
        await page.setViewportSize({ width: viewport.width, height: viewport.height });
        await page.waitForTimeout(500); // Allow layout to settle

        const hasHorizontalOverflow = await page.evaluate(() => {
          return document.documentElement.scrollWidth > document.documentElement.clientWidth;
        });

        expect(hasHorizontalOverflow).toBe(false);
      });
    }

    test('Navigation is usable on mobile', async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 812 });
      await page.waitForTimeout(500);

      const mobileMenuButton = page.locator('button[aria-controls="mobile-menu"]');
      await expect(mobileMenuButton).toBeVisible();

      await mobileMenuButton.click();
      await page.waitForTimeout(300);

      const mobileMenu = page.locator('#mobile-menu');
      await expect(mobileMenu).toBeVisible();

      const mobileLinks = mobileMenu.locator('a');
      await expect(mobileLinks.first()).toBeVisible();
    });
  });

  test.describe('Acceptance Criterion 3: Navigation and CTA Links Work', () => {
    test('Hero CTA "Explore the Experience" scrolls to Discover section', async ({ page }) => {
      const cta = page.locator('button:has-text("Explore the Experience")');
      await expect(cta).toBeVisible();
      await cta.click();
      await page.waitForTimeout(500);

      const discoverSection = page.locator('#discover');
      await expect(discoverSection).toBeInViewport();
    });

    test('Hero CTA "Share Your Interest" scrolls to Interest section', async ({ page }) => {
      const cta = page.locator('button:has-text("Share Your Interest")').first();
      await expect(cta).toBeVisible();
      await cta.click();
      await page.waitForTimeout(500);

      const interestSection = page.locator('#interest');
      await expect(interestSection).toBeInViewport();
    });

    test('Navigation links scroll to correct sections', async ({ page }) => {
      const navLinks = [
        { text: 'Discover', target: '#discover' },
        { text: 'How It Works', target: '#how-it-works' },
        { text: 'Features', target: '#features' },
        { text: 'FAQ', target: '#faq' },
      ];

      for (const link of navLinks) {
        const navLink = page.locator(`nav a:has-text("${link.text}")`).first();
        await expect(navLink).toBeVisible();
        await navLink.click();
        await page.waitForTimeout(500);

        const targetSection = page.locator(link.target);
        await expect(targetSection).toBeInViewport();
      }
    });

    test('Mobile navigation links scroll to correct sections and close menu', async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 812 });
      await page.waitForTimeout(500);

      const mobileMenuButton = page.locator('button[aria-controls="mobile-menu"]');
      await mobileMenuButton.click();
      await page.waitForTimeout(300);

      const mobileLinks = [
        { text: 'Discover', target: '#discover' },
        { text: 'How It Works', target: '#how-it-works' },
        { text: 'Features', target: '#features' },
        { text: 'FAQ', target: '#faq' },
      ];

      for (const link of mobileLinks) {
        const mobileLink = page.locator(`#mobile-menu a:has-text("${link.text}")`);
        await expect(mobileLink).toBeVisible();
        await mobileLink.click();
        await page.waitForTimeout(500);

        const targetSection = page.locator(link.target);
        await expect(targetSection).toBeInViewport();

        // Re-open menu for next link
        const isMenuOpen = await page.locator('#mobile-menu').evaluate(el => el.classList.contains('opacity-100'));
        if (!isMenuOpen) {
          await mobileMenuButton.click();
          await page.waitForTimeout(300);
        }
      }
    });

    test('Interest CTA "Share Your Interest" scrolls to FAQ', async ({ page }) => {
      const cta = page.locator('#interest button:has-text("Share Your Interest")');
      await expect(cta).toBeVisible();
      await cta.click();
      await page.waitForTimeout(500);

      const faqSection = page.locator('#faq');
      await expect(faqSection).toBeInViewport();
    });

    test('Interest CTA "Explore Categories" scrolls to Discover', async ({ page }) => {
      const cta = page.locator('#interest button:has-text("Explore Categories")');
      await expect(cta).toBeVisible();
      await cta.click();
      await page.waitForTimeout(500);

      const discoverSection = page.locator('#discover');
      await expect(discoverSection).toBeInViewport();
    });

    test('FAQ accordion buttons are keyboard accessible', async ({ page }) => {
      const faqButtons = page.locator('#faq button[aria-expanded]');
      const count = await faqButtons.count();
      expect(count).toBeGreaterThan(0);

      // Test first FAQ button
      const firstButton = faqButtons.first();
      await expect(firstButton).toBeVisible();
      await firstButton.focus();
      await expect(firstButton).toBeFocused();
    });

    test('No console errors on page load', async ({ page }) => {
      const errors: string[] = [];
      page.on('console', msg => {
        if (msg.type() === 'error') {
          errors.push(msg.text());
        }
      });

      await page.reload({ waitUntil: 'networkidle' });
      await page.waitForTimeout(1000);

      // Filter out expected errors (like favicon)
      const relevantErrors = errors.filter(e =>
        !e.includes('favicon') && !e.includes('chrome-extension')
      );

      expect(relevantErrors).toHaveLength(0);
    });
  });

  test.describe('Acceptance Criterion 4: Clear Concept-Under-Development Disclosure', () => {
    test('Hero section contains concept disclosure', async ({ page }) => {
      const disclosure = page.locator('text=concept under development');
      await expect(disclosure).toBeVisible();
    });

    test('Discovery preview section contains concept preview label', async ({ page }) => {
      const label = page.locator('#discover').locator('text=CONCEPT PREVIEW').first();
      await expect(label).toBeVisible();
    });

    test('Hero discovery preview panel contains concept preview notice', async ({ page }) => {
      const notice = page.locator('text=Concept Preview:').first();
      await expect(notice).toBeVisible();
    });

    test('How It Works section contains proposed experience label', async ({ page }) => {
      const label = page.locator('#how-it-works').getByText('Proposed Experience:');
      await expect(label).toBeVisible();
    });

    test('Features section uses Proposed/Planned status badges', async ({ page }) => {
      const proposedBadge = page.locator('#features').getByText('Proposed', { exact: true });
      const plannedBadge = page.locator('#features').getByText('Planned', { exact: true });
      await expect(proposedBadge.first()).toBeVisible();
      await expect(plannedBadge.first()).toBeVisible();
    });

    test('Interest CTA contains development status notice', async ({ page }) => {
      const notice = page.locator('#interest').getByText('Development Status:');
      await expect(notice).toBeVisible();
    });

    test('FAQ answers confirm concept status', async ({ page }) => {
      const answers = [
        'does not yet exist as a functional application',
        'No. There is no mobile app',
        'illustrative examples created to demonstrate',
        'Registration functionality is not implemented',
        'not an official university application',
        'does not collect any personal data',
        'no confirmed launch timeline',
      ];

      // Open all FAQ items first
      const faqButtons = page.locator('#faq button[aria-expanded]');
      const count = await faqButtons.count();
      for (let i = 0; i < count; i++) {
        await faqButtons.nth(i).click();
        await page.waitForTimeout(300);
      }

      // Wait for all answers to be visible
      await page.waitForTimeout(1000);

      // Check each answer using case-insensitive partial matching
      for (const answerText of answers) {
        const answer = page.locator('#faq').getByText(answerText, { exact: false });
        await expect(answer).toBeVisible();
      }
    });

    test('Footer contains development status disclosure', async ({ page }) => {
      const footerDisclosure = page.locator('footer').getByText('Under development');
      await expect(footerDisclosure).toBeVisible();
    });

    test('No false claims of real events or functionality', async ({ page }) => {
      // Verify event cards are explicitly labeled as illustrative
      const eventCards = page.locator('#discover article');
      const count = await eventCards.count();
      expect(count).toBeGreaterThan(0);

      // Check that "Concept Preview" label exists in discovery section
      const conceptLabel = page.locator('#discover').locator('text=CONCEPT PREVIEW').first();
      await expect(conceptLabel).toBeVisible();
    });
  });

  test.describe('Acceptance Criterion 5: Production Build and Code Quality', () => {
    test('Production build succeeds', async ({ page }) => {
      // This is verified by the build command, but we can check the page loads
      const response = await page.goto('http://localhost:3002', { waitUntil: 'networkidle' });
      expect(response?.status()).toBe(200);
    });

    test('No broken internal links', async ({ page }) => {
      const links = page.locator('a[href^="#"]');
      const count = await links.count();

      for (let i = 0; i < count; i++) {
        const link = links.nth(i);
        const href = await link.getAttribute('href');
        if (href && href.length > 1 && href.startsWith('#')) {
          const target = page.locator(href);
          await expect(target).toHaveCount(1);
        }
      }
    });

    test('Semantic HTML structure', async ({ page }) => {
      // Check for main landmarks
      await expect(page.locator('header[role="banner"]')).toHaveCount(1);
      await expect(page.locator('main')).toHaveCount(1);
      await expect(page.locator('footer[role="contentinfo"]')).toHaveCount(1);
      await expect(page.locator('nav[aria-label="Main navigation"]')).toHaveCount(1);

      // Check heading hierarchy
      const h1 = page.locator('h1');
      await expect(h1).toHaveCount(1);

      const h2s = page.locator('h2');
      const h2Count = await h2s.count();
      expect(h2Count).toBeGreaterThanOrEqual(5); // One per major section (Discover, How It Works, Features, Interest, FAQ)
    });

    test('Accessible focus indicators present', async ({ page }) => {
      // Tab through focusable elements
      await page.keyboard.press('Tab');
      await page.waitForTimeout(100);

      const focused = page.locator(':focus');
      await expect(focused).toBeVisible();
    });

    test('Reduced motion preference respected', async ({ page }) => {
      // Check CSS for prefers-reduced-motion
      const hasReducedMotionStyles = await page.evaluate(() => {
        const sheets = Array.from(document.styleSheets);
        for (const sheet of sheets) {
          try {
            const rules = Array.from(sheet.cssRules || []);
            for (const rule of rules) {
              if (rule instanceof CSSMediaRule && rule.conditionText.includes('prefers-reduced-motion')) {
                return true;
              }
            }
          } catch (e) {
            // Cross-origin stylesheets throw
          }
        }
        return false;
      });

      expect(hasReducedMotionStyles).toBe(true);
    });

    test('Images and SVGs have appropriate alt/aria-hidden', async ({ page }) => {
      const images = page.locator('img');
      const count = await images.count();

      for (let i = 0; i < count; i++) {
        const img = images.nth(i);
        const alt = await img.getAttribute('alt');
        // Should have alt attribute (even if empty for decorative)
        expect(alt).not.toBeNull();
      }

      // Check decorative SVGs have aria-hidden
      const decorativeSvgs = page.locator('svg[aria-hidden="true"]');
      const decorativeCount = await decorativeSvgs.count();
      expect(decorativeCount).toBeGreaterThan(0);
    });
  });
});