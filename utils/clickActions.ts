import { Locator } from '@playwright/test';

/**
 * Méthodes utilitaires pour les actions de clic
 */
export class ClickActions {
  /**
   * Clique sur un élément avec attente de visibilité
   * @param locator - Le sélecteur de l'élément
   */
  static async click(locator: Locator): Promise<void> {
    await locator.waitFor({ state: 'visible' });
    await locator.click();
  }

  /**
   * Clique sur un élément avec force (même si non visible)
   * @param locator - Le sélecteur de l'élément
   */
  static async forceClick(locator: Locator): Promise<void> {
    await locator.click({ force: true });
  }

  /**
   * Double-clique sur un élément
   * @param locator - Le sélecteur de l'élément
   */
  static async doubleClick(locator: Locator): Promise<void> {
    await locator.waitFor({ state: 'visible' });
    await locator.dblclick();
  }

  /**
   * Clique sur un élément avec un délai
   * @param locator - Le sélecteur de l'élément
   * @param delay - Délai en millisecondes avant le clic
   */
  static async clickWithDelay(
    locator: Locator,
    delay: number = 500
  ): Promise<void> {
    await locator.waitFor({ state: 'visible' });
    await new Promise((resolve) => setTimeout(resolve, delay));
    await locator.click();
  }
}
