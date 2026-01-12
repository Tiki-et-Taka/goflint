import { Page, Locator } from '@playwright/test';

/**
 * Page Object Model pour Wikipedia
 */
export class WikipediaPage {
  readonly page: Page;
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly firstHeading: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchInput = page.locator('input[name="search"]');
    this.searchButton = page.locator('button[type="submit"]');
    this.firstHeading = page.locator('#firstHeading');
  }

  /**
   * Navigue vers la page d'accueil de Wikipedia
   */
  async goto(): Promise<void> {
    await this.page.goto('https://www.wikipedia.org');
  }

  /**
   * Remplit le champ de recherche avec un terme
   * @param searchTerm - Le terme à rechercher
   */
  async fillSearchInput(searchTerm: string): Promise<void> {
    await this.searchInput.fill(searchTerm);
  }

  /**
   * Clique sur le bouton de recherche
   */
  async clickSearchButton(): Promise<void> {
    await this.searchButton.click();
  }

  /**
   * Effectue une recherche complète
   * @param searchTerm - Le terme à rechercher
   */
  async search(searchTerm: string): Promise<void> {
    await this.fillSearchInput(searchTerm);
    await this.clickSearchButton();
  }

  /**
   * Vérifie que le titre de la page contient le texte attendu
   * @param expectedTitle - Le titre attendu
   */
  async verifyPageTitle(expectedTitle: string): Promise<void> {
    await this.firstHeading.waitFor({ state: 'visible' });
    const title = await this.firstHeading.textContent();
    if (!title?.includes(expectedTitle)) {
      throw new Error(`Le titre "${title}" ne contient pas "${expectedTitle}"`);
    }
  }

  /**
   * Récupère le titre de la page actuelle
   */
  async getPageTitle(): Promise<string | null> {
    await this.firstHeading.waitFor({ state: 'visible' });
    return await this.firstHeading.textContent();
  }
}
