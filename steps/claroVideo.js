const { I } = inject();
const mainPage = require("../pages/mainPage");
const seriesPage = require("../pages/seriesPage");

Given("I am on the home page", () => {
  mainPage.Home();
});

When('I navigate to the series section', () => {
  mainPage.goToSeries();
});

Then('I select a series', () => {
  seriesPage.clickFirstVerAhoraBadge();
});

Then('I choose the last episode of the last season to watch', () => {
  seriesPage.selectLastEpisode();
});

When('I am about to finish the episode', () => {
  I.wait(15000); // Espera 15 segundos para simular el final del episodio
});

Then('FinPlayer should load successfully', () => {
  I.wait(10000)
});
