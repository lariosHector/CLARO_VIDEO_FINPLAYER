const { I } = inject();
const assert = require("assert");

class MainPage {
  series = locate("span.section-nav").withText("Series");
  profileAvatar = locate("div.profile-avatar__img").first();

  Home() {
    I.amOnPage("/");
    I.waitForElement(this.profileAvatar, 10);
    I.click(this.profileAvatar);
  }

  goToSeries() {
    I.waitForElement(this.series, 10);
    I.click(this.series);
  }
}

module.exports = new MainPage();
