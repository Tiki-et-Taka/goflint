import { Page, Locator } from '@playwright/test';

/**
 * Méthodes utilitaires pour les actions d'attente
 */
export class WaitActions {
  /**
   * Attend que la page soit complètement chargée
   * @param page - L'instance de la page
   */
  static async waitForPageLoad(page: Page): Promise<void> {
    await page.waitForLoadState('networkidle');
  }

  /**
   * Attend qu'un élément soit visible
   * @param locator - Le sélecteur de l'élément
   * @param timeout - Timeout en millisecondes (défaut: 30000)
   */
  static async waitForVisible(
    locator: Locator,
    timeout: number = 30000
  ): Promise<void> {
    await locator.waitFor({ state: 'visible', timeout });
  }

  /**
   * Attend qu'un élément soit caché
   * @param locator - Le sélecteur de l'élément
   * @param timeout - Timeout en millisecondes (défaut: 30000)
   */
  static async waitForHidden(
    locator: Locator,
    timeout: number = 30000
  ): Promise<void> {
    await locator.waitFor({ state: 'hidden', timeout });
  }

  /**
   * Attend un délai spécifique
   * @param milliseconds - Délai en millisecondes
   */
  static async wait(milliseconds: number): Promise<void> {
    await new Promise((resolve) => setTimeout(resolve, milliseconds));
  }
}
