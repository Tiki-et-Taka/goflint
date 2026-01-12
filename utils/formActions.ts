import { Locator, Page } from '@playwright/test';

/**
 * Méthodes utilitaires pour les actions sur les formulaires
 */
export class FormActions {
  /**
   * Remplit un champ de formulaire
   * @param locator - Le sélecteur du champ
   * @param value - La valeur à saisir
   */
  static async fillField(locator: Locator, value: string): Promise<void> {
    await locator.waitFor({ state: 'visible' });
    await locator.clear();
    await locator.fill(value);
  }

  /**
   * Remplit un champ de formulaire avec vérification
   * @param locator - Le sélecteur du champ
   * @param value - La valeur à saisir
   */
  static async fillFieldWithVerification(
    locator: Locator,
    value: string
  ): Promise<void> {
    await this.fillField(locator, value);
    const actualValue = await locator.inputValue();
    if (actualValue !== value) {
      throw new Error(
        `La valeur saisie "${actualValue}" ne correspond pas à la valeur attendue "${value}"`
      );
    }
  }

  /**
   * Remplit un champ de manière progressive (caractère par caractère)
   * @param locator - Le sélecteur du champ
   * @param value - La valeur à saisir
   */
  static async fillFieldProgressively(
    locator: Locator,
    value: string
  ): Promise<void> {
    await locator.waitFor({ state: 'visible' });
    await locator.clear();
    await locator.type(value, { delay: 50 });
  }
}
