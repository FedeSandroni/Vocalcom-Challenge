import { Given, Then, When } from '@badeball/cypress-cucumber-preprocessor';

const getTextareaByLabel = (labelText: string) => {
  return cy
    .contains('label', labelText)
    .closest('div')
    .parent()
    .find('textarea');
};

Given(
  'User opens the {string} page and device is {string}',
  (path: string, device: Cypress.ViewportPreset) => {
    cy.viewport(device);
    cy.visit(path);
  },
);

Given('API responds with word search result:', (payload: string) => {
  const body = JSON.parse(payload);
  cy.intercept('POST', '**/wordsearch', { statusCode: 200, body });
});

When('User checks the checkbox with id {string}', (id: string) => {
  cy.get(`#${id}[role="checkbox"]`).click();
});

When('User clicks on the button with id {string}', (id: string) => {
  cy.get(`#${id}`).click();
});

When('User clicks on the button with text {string}', (text: string) => {
  cy.contains('button', text).click();
});

When(
  'User types {string} in the {string} input',
  (text: string, input: string) => {
    cy.get(`input[id="${input}"]`).type(text);
  },
);

When('User types in the {string} textarea:', (labelText: string, text: string) => {
  getTextareaByLabel(labelText).clear().type(text, { delay: 0 });
});

When('User clears the {string} textarea', (labelText: string) => {
  getTextareaByLabel(labelText).clear();
});

When(
  'User clears the content of the {string} input',
  (inputSelector: string) => {
    cy.get(`input[id="${inputSelector}"]`).clear();
  },
);

When(
  'User checks the input type checkbox with name {string}',
  (name: string) => {
    cy.get(`input[id="${name}"]`)
      .siblings('button[role="checkbox"]')
      .click({ force: true });
  },
);

Then('URL includes {string}', (path: string) => {
  cy.url().should('include', path);
});

Then(
  'View renders a {string} displaying the text {string}',
  (element: string, text: string) => {
    cy.get(element).contains(text);
  },
);

Then(
  'View does not render a {string} displaying the text {string}',
  (element: string, text: string) => {
    cy.contains(element, text).should('not.exist');
  },
);

Then('Button {string} is disabled', (text: string) => {
  cy.contains('button', text).should('be.disabled');
});

Then('Button {string} is enabled', (text: string) => {
  cy.contains('button', text).should('be.enabled');
});

Then('Matrix grid has {int} highlighted cells', (count: number) => {
  cy.get('table[aria-label="Character matrix grid"]')
    .find('.bg-amber-200')
    .should('have.length', count);
});

Then('User takes a screenshot called {string}', (screenshotName: string) => {
  cy.screenshot(screenshotName);
});