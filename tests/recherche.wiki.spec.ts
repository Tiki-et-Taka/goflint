import { test, expect } from '@playwright/test';
import { WikipediaPage } from '../pages/WikipediaPage';
import { FormActions } from '../utils/formActions';
import { ClickActions } from '../utils/clickActions';
import { WaitActions } from '../utils/waitActions';

// Variable pour le terme de recherche
const SEARCH_TERM = 'Mickey 17';

/**
 * Tests de recherche Wikipedia
 * Pour exécuter avec Chrome : npx playwright test --project=chrome
 */
test.describe(`Recherche Wikipedia - ${SEARCH_TERM}`, () => {
  test(`Rechercher la page ${SEARCH_TERM} sur Wikipedia avec Chrome`, async ({
    page,
  }) => {
    // Initialisation de la page Wikipedia
    const wikipediaPage = new WikipediaPage(page);

    // Navigation vers Wikipedia
    await wikipediaPage.goto();
    await WaitActions.waitForPageLoad(page);

    // Recherche du mot-clé en utilisant les méthodes utilitaires
    await FormActions.fillField(wikipediaPage.searchInput, SEARCH_TERM);
    await ClickActions.click(wikipediaPage.searchButton);

    // Attente du chargement de la page de résultats
    await WaitActions.waitForVisible(wikipediaPage.firstHeading);

    // Vérification que la page contient le mot-clé dans le titre
    const pageTitle = await wikipediaPage.getPageTitle();
    expect(pageTitle).toContain(SEARCH_TERM);

    // Vérification alternative avec la méthode de la page
    await wikipediaPage.verifyPageTitle(SEARCH_TERM);
  });

  test(`Rechercher la page ${SEARCH_TERM} - Version simplifiée avec méthodes de page`, async ({
    page,
  }) => {
    const wikipediaPage = new WikipediaPage(page);

    // Navigation et recherche en une seule méthode
    await wikipediaPage.goto();
    await WaitActions.waitForPageLoad(page);
    await wikipediaPage.search(SEARCH_TERM);

    // Vérification
    await WaitActions.waitForVisible(wikipediaPage.firstHeading);
    await expect(wikipediaPage.firstHeading).toContainText(SEARCH_TERM);
  });
});
