import { test, expect } from '@playwright/test';
import { WikipediaPage } from '../pages/WikipediaPage';
import { FormActions } from '../utils/formActions';
import { ClickActions } from '../utils/clickActions';
import { WaitActions } from '../utils/waitActions';

// Variable pour le terme de recherche
const SEARCH_TERM = 'C à vous';

/**
 * Tests de recherche Wikipedia avec 5 secondes de pauses entre chaque étape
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
    await WaitActions.wait(5000); // Attente de 5 secondes

    // Recherche du mot-clé en utilisant les méthodes utilitaires
    await FormActions.fillField(wikipediaPage.searchInput, SEARCH_TERM);
    await WaitActions.wait(5000); // Attente de 5 secondes
    await ClickActions.click(wikipediaPage.searchButton);

    // Attente du chargement de la page de résultats
    await WaitActions.waitForVisible(wikipediaPage.firstHeading);
    await WaitActions.wait(5000); // Attente de 5 secondes

    // Vérification que la page contient le mot-clé dans le titre
    const pageTitle = await wikipediaPage.getPageTitle();
    expect(pageTitle).toContain(SEARCH_TERM);
    await WaitActions.wait(5000); // Attente de 5 secondes

    // Vérification alternative avec la méthode de la page
    await wikipediaPage.verifyPageTitle(SEARCH_TERM);
    await WaitActions.wait(5000); // Attente de 5 secondes
  });

  test(`Rechercher la page ${SEARCH_TERM} - Version simplifiée avec méthodes de page`, async ({
    page,
  }) => {
    const wikipediaPage = new WikipediaPage(page);

    // Navigation et recherche en une seule méthode
    await wikipediaPage.goto();
    await WaitActions.waitForPageLoad(page);
    await WaitActions.wait(5000); // Attente de 5 secondes
    await wikipediaPage.search(SEARCH_TERM);

    // Vérification
    await WaitActions.waitForVisible(wikipediaPage.firstHeading);
    await WaitActions.wait(5000); // Attente de 5 secondes
    await expect(wikipediaPage.firstHeading).toContainText(SEARCH_TERM);
    await WaitActions.wait(5000); // Attente de 5 secondes
  });
});
