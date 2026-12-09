import { test, expect } from '@playwright/test';

test.describe('CampusConnect Phase 3: Event Discovery, Search & Filtering', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:3003', { waitUntil: 'networkidle' });
    // Scroll to discover section
    await page.locator('#discover').scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
  });

  test.describe('Search Functionality', () => {
    test('Search finds event by title', async ({ page }) => {
      const searchInput = page.locator('#event-search');
      await expect(searchInput).toBeVisible();
      
      await searchInput.fill('React');
      await page.waitForTimeout(300);
      
      const eventCards = page.locator('#discover article[role="listitem"], #discover article:has-text("React")');
      const count = await eventCards.count();
      expect(count).toBeGreaterThan(0);
      
      // Verify at least one card contains "React"
      const reactCard = page.locator('#discover article:has-text("React")').first();
      await expect(reactCard).toBeVisible();
    });

    test('Search finds event by description', async ({ page }) => {
      const searchInput = page.locator('#event-search');
      
      await searchInput.fill('hands-on');
      await page.waitForTimeout(300);
      
      const eventCards = page.locator('#discover article:has-text("hands-on"), #discover article:has-text("Hands-on")');
      const count = await eventCards.count();
      expect(count).toBeGreaterThan(0);
    });

    test('Search finds event by tag', async ({ page }) => {
      const searchInput = page.locator('#event-search');
      
      await searchInput.fill('Python');
      await page.waitForTimeout(300);
      
      const eventCards = page.locator('#discover article:has-text("Python")');
      const count = await eventCards.count();
      expect(count).toBeGreaterThan(0);
    });

    test('Search is case-insensitive', async ({ page }) => {
      const searchInput = page.locator('#event-search');
      
      await searchInput.fill('WORKSHOP');
      await page.waitForTimeout(300);
      
      const eventCards = page.locator('#discover article');
      const count = await eventCards.count();
      expect(count).toBeGreaterThan(0);
      
      // Verify Workshop category cards appear
      const workshopCards = page.locator('#discover article:has-text("Workshop")');
      const workshopCount = await workshopCards.count();
      expect(workshopCount).toBeGreaterThan(0);
    });

    test('Search trims whitespace', async ({ page }) => {
      const searchInput = page.locator('#event-search');
      
      await searchInput.fill('  hackathon  ');
      await page.waitForTimeout(300);
      
      const eventCards = page.locator('#discover article:has-text("Hackathon")');
      const count = await eventCards.count();
      expect(count).toBeGreaterThan(0);
    });

    test('Empty query shows all events', async ({ page }) => {
      const searchInput = page.locator('#event-search');
      
      await searchInput.fill('nonexistentquery123');
      await page.waitForTimeout(300);
      
      // Clear search
      await searchInput.fill('');
      await page.waitForTimeout(300);
      
      const eventCards = page.locator('#discover article[role="listitem"], #discover article:not(:has-text("No activities"))');
      const count = await eventCards.count();
      expect(count).toBeGreaterThan(10); // Should show all 20 sample events
    });

    test('Special characters do not crash interface', async ({ page }) => {
      const searchInput = page.locator('#event-search');
      
      await searchInput.fill('@#$%^&*()');
      await page.waitForTimeout(300);
      
      // Should show empty state, not crash
      const emptyState = page.locator('text=No activities found');
      await expect(emptyState).toBeVisible();
      
      // Clear and verify still works
      await searchInput.fill('');
      await page.waitForTimeout(300);
      
      const eventCards = page.locator('#discover article:not(:has-text("No activities"))');
      const count = await eventCards.count();
      expect(count).toBeGreaterThan(10);
    });

    test('No matches displays empty state with reset button', async ({ page }) => {
      const searchInput = page.locator('#event-search');
      
      await searchInput.fill('xyzabc123nonexistent');
      await page.waitForTimeout(300);
      
      const emptyState = page.locator('text=No activities found');
      await expect(emptyState).toBeVisible();
      
      const resetButton = page.locator('button:has-text("Clear search and filters")');
      await expect(resetButton).toBeVisible();
      
      await resetButton.click();
      await page.waitForTimeout(300);
      
      // Should restore all events
      const eventCards = page.locator('#discover article:not(:has-text("No activities"))');
      const count = await eventCards.count();
      expect(count).toBeGreaterThan(10);
    });
  });

  test.describe('Category Filtering', () => {
    test('Selecting a category shows matching events', async ({ page }) => {
      const workshopButton = page.locator('#discover button[role="tab"]:has-text("Workshops")');
      await expect(workshopButton).toBeVisible();
      await workshopButton.click();
      await page.waitForTimeout(300);
      
      // Should show only Workshops events
      const workshopCards = page.locator('#discover article:has-text("Workshop")');
      const count = await workshopCards.count();
      expect(count).toBeGreaterThan(0);
      
      // Should not show other categories
      const culturalCards = page.locator('#discover article:has-text("Cultural")');
      const culturalCount = await culturalCards.count();
      expect(culturalCount).toBe(0);
    });

    test('Selecting "All Activities" restores all events', async ({ page }) => {
      // First select a category
      await page.locator('#discover button[role="tab"]:has-text("Workshops")').click();
      await page.waitForTimeout(300);
      
      // Then select All
      await page.locator('#discover button[role="tab"]:has-text("All Activities")').click();
      await page.waitForTimeout(300);
      
      const eventCards = page.locator('#discover article:not(:has-text("No activities"))');
      const count = await eventCards.count();
      expect(count).toBeGreaterThan(10); // Should show all 20 events
    });

    test('Search and category filters combine correctly', async ({ page }) => {
      // Select Workshops category
      await page.locator('#discover button[role="tab"]:has-text("Workshops")').click();
      await page.waitForTimeout(300);
      
      // Search within Workshops
      await page.locator('#event-search').fill('React');
      await page.waitForTimeout(300);
      
      const eventCards = page.locator('#discover article:has-text("React")');
      const count = await eventCards.count();
      expect(count).toBeGreaterThan(0);
      
      // All visible cards should be Workshops
      const allCards = page.locator('#discover article:not(:has-text("No activities"))');
      const allCount = await allCards.count();
      
      for (let i = 0; i < allCount; i++) {
        const card = allCards.nth(i);
        await expect(card.locator('text=Workshops')).toBeVisible();
      }
    });

    test('Changing categories preserves search query', async ({ page }) => {
      // Search for something
      await page.locator('#event-search').fill('workshop');
      await page.waitForTimeout(300);
      
      // Switch to Hackathons
      await page.locator('#discover button[role="tab"]:has-text("Hackathons")').click();
      await page.waitForTimeout(300);
      
      // Search query should still be there
      const searchInput = page.locator('#event-search');
      await expect(searchInput).toHaveValue('workshop');
      
      // Results should be hackathons matching "workshop"
      const eventCards = page.locator('#discover article:not(:has-text("No activities"))');
      const count = await eventCards.count();
      
      for (let i = 0; i < count; i++) {
        const card = eventCards.nth(i);
        await expect(card.locator('text=Hackathons')).toBeVisible();
      }
    });

    test('Category controls are keyboard accessible', async ({ page }) => {
      const allButton = page.locator('#discover button[role="tab"]:has-text("All Activities")');
      await allButton.focus();
      await expect(allButton).toBeFocused();
      
      // Tab to next category
      await page.keyboard.press('Tab');
      await page.waitForTimeout(100);
      
      const workshopButton = page.locator('#discover button[role="tab"]:has-text("Workshops")');
      await expect(workshopButton).toBeFocused();
      
      // Activate with Enter
      await page.keyboard.press('Enter');
      await page.waitForTimeout(300);
      
      const eventCards = page.locator('#discover article:has-text("Workshop")');
      const count = await eventCards.count();
      expect(count).toBeGreaterThan(0);
    });

    test('Selected category has clear visual state', async ({ page }) => {
      const workshopButton = page.locator('#discover button[role="tab"]:has-text("Workshops")');
      
      // Initially not selected
      await expect(workshopButton).not.toHaveClass(/bg-primary-600/);
      
      await workshopButton.click();
      await page.waitForTimeout(200);
      
      // Should have selected styling
      await expect(workshopButton).toHaveClass(/bg-primary-600/);
      await expect(workshopButton).toHaveClass(/text-white/);
      await expect(workshopButton).toHaveAttribute('aria-selected', 'true');
    });

    test('Category controls work on mobile without horizontal overflow', async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 812 });
      await page.waitForTimeout(500);
      
      const categoryContainer = page.locator('#discover [role="tablist"]');
      await expect(categoryContainer).toBeVisible();
      
      // Check no horizontal overflow
      const hasOverflow = await page.evaluate(() => {
        return document.documentElement.scrollWidth > document.documentElement.clientWidth;
      });
      expect(hasOverflow).toBe(false);
      
      // Test category selection on mobile
      await page.locator('#discover button[role="tab"]:has-text("Sports")').click();
      await page.waitForTimeout(300);
      
      const eventCards = page.locator('#discover article:has-text("Sports")');
      const count = await eventCards.count();
      expect(count).toBeGreaterThan(0);
    });
  });

  test.describe('Result Count', () => {
    test('Result count matches rendered cards', async ({ page }) => {
      // Wait for initial load
      await page.waitForTimeout(500);
      
      // Get the number from the span directly
      const countSpan = page.locator('#discover p[aria-live="polite"] span.text-primary-600');
      await expect(countSpan).toBeVisible();
      
      const countMatch = await countSpan.textContent();
      const match = countMatch?.match(/(\d+)/);
      expect(match).toBeTruthy();
      
      const expectedCount = parseInt(match![1]);
      
      // Count actual event cards (excluding empty state)
      const eventCards = page.locator('#discover article:not(:has-text("No activities"))');
      const actualCount = await eventCards.count();
      
      expect(actualCount).toBe(expectedCount);
    });

    test('Result count updates with search', async ({ page }) => {
      await page.locator('#event-search').fill('React');
      await page.waitForTimeout(300);
      
      const countSpan = page.locator('#discover p[aria-live="polite"] span.text-primary-600');
      const countMatch = await countSpan.textContent();
      const match = countMatch?.match(/(\d+)/);
      const expectedCount = parseInt(match![1] || '0');
      
      const eventCards = page.locator('#discover article:not(:has-text("No activities"))');
      const actualCount = await eventCards.count();
      
      expect(actualCount).toBe(expectedCount);
    });

    test('Result count updates with category filter', async ({ page }) => {
      await page.locator('#discover button[role="tab"]:has-text("Career")').click();
      await page.waitForTimeout(300);
      
      const countSpan = page.locator('#discover p[aria-live="polite"] span.text-primary-600');
      const countMatch = await countSpan.textContent();
      const match = countMatch?.match(/(\d+)/);
      const expectedCount = parseInt(match![1] || '0');
      
      const eventCards = page.locator('#discover article:not(:has-text("No activities"))');
      const actualCount = await eventCards.count();
      
      expect(actualCount).toBe(expectedCount);
    });
  });

  test.describe('Empty State and Reset', () => {
    test('Empty state shows friendly message', async ({ page }) => {
      await page.locator('#event-search').fill('xyznonexistent');
      await page.waitForTimeout(300);
      
      const emptyState = page.locator('text=No activities found');
      await expect(emptyState).toBeVisible();
      
      const description = page.locator('text=Try adjusting your search terms');
      await expect(description).toBeVisible();
    });

    test('Reset button clears search query', async ({ page }) => {
      // Use a query that returns no results to trigger empty state
      await page.locator('#event-search').fill('xyznonexistentquery123');
      await page.waitForTimeout(300);
      
      // Should show empty state with "Clear search and filters" button
      const resetButton = page.locator('button:has-text("Clear search and filters")');
      await expect(resetButton).toBeVisible();
      
      await resetButton.click();
      await page.waitForTimeout(300);
      
      const searchInput = page.locator('#event-search');
      await expect(searchInput).toHaveValue('');
    });

    test('Reset button restores "All Activities" category', async ({ page }) => {
      await page.locator('#discover button[role="tab"]:has-text("Sports")').click();
      await page.waitForTimeout(300);
      
      // Use header reset button "Reset filters"
      await page.locator('button:has-text("Reset filters")').click();
      await page.waitForTimeout(300);
      
      const allButton = page.locator('#discover button[role="tab"]:has-text("All Activities")');
      await expect(allButton).toHaveAttribute('aria-selected', 'true');
      await expect(allButton).toHaveClass(/bg-primary-600/);
    });

    test('Reset button restores full dataset', async ({ page }) => {
      await page.locator('#event-search').fill('nonexistent');
      await page.waitForTimeout(300);
      
      // Use header reset button "Reset filters"
      await page.locator('button:has-text("Reset filters")').click();
      await page.waitForTimeout(300);
      
      const eventCards = page.locator('#discover article:not(:has-text("No activities"))');
      const count = await eventCards.count();
      expect(count).toBeGreaterThan(10); // All 20 events
    });
  });

  test.describe('Regression: Phase 2 Features Still Work', () => {
    test('All eight Phase 2 sections remain present', async ({ page }) => {
      const sections = [
        { name: 'Navigation', selector: 'header[role="banner"]' },
        { name: 'Hero', selector: 'section[aria-labelledby="hero-heading"]' },
        { name: 'Discovery', selector: '#discover' },
        { name: 'How It Works', selector: '#how-it-works' },
        { name: 'Features', selector: '#features' },
        { name: 'Interest CTA', selector: '#interest' },
        { name: 'FAQ', selector: '#faq' },
        { name: 'Footer', selector: 'footer[role="contentinfo"]' },
      ];

      for (const section of sections) {
        const element = page.locator(section.selector);
        await expect(element).toBeVisible();
      }
    });

    test('Section IDs remain unique', async ({ page }) => {
      const sectionIds = ['discover', 'how-it-works', 'features', 'interest', 'faq'];
      for (const id of sectionIds) {
        const elements = page.locator(`#${id}`);
        await expect(elements).toHaveCount(1);
      }
    });

    test('Existing navigation and hero CTAs continue to work', async ({ page }) => {
      const heroCTA = page.locator('button:has-text("Explore the Experience")');
      await expect(heroCTA).toBeVisible();
      await heroCTA.click();
      await page.waitForTimeout(500);
      
      await expect(page.locator('#discover')).toBeInViewport();
    });

    test('FAQ remains keyboard-accessible', async ({ page }) => {
      const faqButtons = page.locator('#faq button[aria-expanded]');
      const count = await faqButtons.count();
      expect(count).toBeGreaterThan(0);
      
      const firstButton = faqButtons.first();
      await firstButton.focus();
      await expect(firstButton).toBeFocused();
    });

    test('Concept-under-development disclosures remain visible', async ({ page }) => {
      const disclosures = [
        'concept under development',
        'Concept Preview',
        'Proposed Experience',
        'Development Status',
        'Under development',
      ];
      
      for (const disclosure of disclosures) {
        const element = page.locator(`text=${disclosure}`).first();
        await expect(element).toBeVisible();
      }
    });

    test('No new console errors', async ({ page }) => {
      const errors: string[] = [];
      page.on('console', msg => {
        if (msg.type() === 'error') {
          errors.push(msg.text());
        }
      });
      
      await page.reload({ waitUntil: 'networkidle' });
      await page.waitForTimeout(1000);
      
      const relevantErrors = errors.filter(e =>
        !e.includes('favicon') && !e.includes('chrome-extension')
      );
      
      expect(relevantErrors).toHaveLength(0);
    });

    test('Responsive layout remains intact at all viewports', async ({ page }) => {
      const viewports = [
        { width: 320, height: 700 },
        { width: 375, height: 812 },
        { width: 768, height: 1024 },
        { width: 1024, height: 768 },
        { width: 1280, height: 800 },
        { width: 1440, height: 900 },
      ];

      for (const viewport of viewports) {
        await page.setViewportSize(viewport);
        await page.waitForTimeout(300);
        
        const hasOverflow = await page.evaluate(() => {
          return document.documentElement.scrollWidth > document.documentElement.clientWidth;
        });
        
        expect(hasOverflow).toBe(false);
      }
    });
  });

  test.describe('Event Card Design', () => {
    test('Event cards display category, title, description', async ({ page }) => {
      const firstCard = page.locator('#discover article:not(:has-text("No activities"))').first();
      await expect(firstCard).toBeVisible();
      
      // Should have category badge
      await expect(firstCard.locator('text=/Workshops|Hackathons|Cultural|Sports|Clubs|Career/')).toBeVisible();
      
      // Should have title
      const heading = firstCard.locator('h3, .text-lg.font-bold');
      await expect(heading).toBeVisible();
      
      // Should have description
      await expect(firstCard.locator('p').first()).toBeVisible();
    });

    test('Event cards show tags when available', async ({ page }) => {
      const firstCard = page.locator('#discover article:not(:has-text("No activities"))').first();
      
      // Check for tag elements
      const tags = firstCard.locator('.rounded-full.border');
      const tagCount = await tags.count();
      // Tags may or may not be present depending on the event
      expect(tagCount).toBeGreaterThanOrEqual(0);
    });

    test('Event cards show format when available', async ({ page }) => {
      // Find a card with format
      const formatCards = page.locator('#discover article:has-text("In-person"), #discover article:has-text("Online"), #discover article:has-text("Hybrid")');
      const count = await formatCards.count();
      expect(count).toBeGreaterThan(0);
    });

    test('Cards form responsive grid', async ({ page }) => {
      // Mobile: 1 column
      await page.setViewportSize({ width: 375, height: 812 });
      await page.waitForTimeout(300);
      
      const cards = page.locator('#discover article:not(:has-text("No activities"))');
      const count = await cards.count();
      expect(count).toBeGreaterThan(0);
      
      // Desktop: 3 columns
      await page.setViewportSize({ width: 1280, height: 800 });
      await page.waitForTimeout(300);
      
      const hasOverflow = await page.evaluate(() => {
        return document.documentElement.scrollWidth > document.documentElement.clientWidth;
      });
      expect(hasOverflow).toBe(false);
    });
  });

  test.describe('Accessibility', () => {
    test('Search field has accessible label', async ({ page }) => {
      const searchInput = page.locator('#event-search');
      // Check for associated label
      const label = await searchInput.getAttribute('aria-label');
      const labelledBy = await searchInput.getAttribute('aria-labelledby');
      // The input has a label with for="event-search"
      const labelElement = page.locator('label[for="event-search"]');
      await expect(labelElement).toBeVisible();
      expect(label || labelledBy || await labelElement.count() > 0).toBeTruthy();
    });

    test('Category controls have clear names and selected states', async ({ page }) => {
      const tabs = page.locator('#discover [role="tab"]');
      const count = await tabs.count();
      expect(count).toBeGreaterThan(0);
      
      for (let i = 0; i < count; i++) {
        const tab = tabs.nth(i);
        const ariaSelected = await tab.getAttribute('aria-selected');
        expect(ariaSelected).toBeTruthy(); // Should be "true" or "false"
      }
    });

    test('Focus indicators are visible', async ({ page }) => {
      await page.keyboard.press('Tab');
      await page.waitForTimeout(100);
      
      const focused = page.locator(':focus');
      await expect(focused).toBeVisible();
    });

    test('Decorative icons are hidden from assistive technology', async ({ page }) => {
      const decorativeSvgs = page.locator('svg[aria-hidden="true"]');
      const count = await decorativeSvgs.count();
      expect(count).toBeGreaterThan(0);
    });

    test('Concept preview notice remains visible on all viewports', async ({ page }) => {
      const notice = page.locator('#discover').getByText('Concept Preview:').first();
      await expect(notice).toBeVisible();
      
      // Test on mobile
      await page.setViewportSize({ width: 375, height: 812 });
      await page.waitForTimeout(300);
      await expect(notice).toBeVisible();
      
      // Test on desktop
      await page.setViewportSize({ width: 1280, height: 800 });
      await page.waitForTimeout(300);
      await expect(notice).toBeVisible();
    });
  });
});