// pages/SeriesPage.js
const { I } = inject();

class SeriesPage {
  constructor() {
    // Primer badge "VER AHORA"
    this.firstVerAhoraBadge = locate("div.posterLabel--text.labels_free_value")
      .withText("VER AHORA")
      .first();
    this.carruselNextButton = locate(
      "div.episodes_section__container_vcard_right_icon"
    );
  }

  /**
   * Clic al primer badge "VER AHORA".
   * Si el badge no es clickeable, hace clic al contenedor .default-card cercano (fallback).
   */
  async clickFirstVerAhoraBadge() {
    I.waitForElement(this.firstVerAhoraBadge, 10);

    // Intento directo: click al badge
    try {
      I.click(this.firstVerAhoraBadge);
      return;
    } catch (e) {
      I.say("El badge no respondió al click directo, intento fallback…");
    }

    // Fallback: click al .default-card más cercano
    await I.executeScript((badgeSelector) => {
      const badge = document.querySelector(badgeSelector);
      if (!badge) return;

      // Busca el .default-card contenedor
      const card = badge.closest(".default-card") || badge.parentElement;
      if (!card) return;

      // Prioriza imagen o enlace dentro de la card
      const clickable =
        card.querySelector("a, button, img, .default-card__image") || card;

      clickable.dispatchEvent(
        new MouseEvent("click", { bubbles: true, cancelable: true })
      );
    }, "div.posterLabel .posterLabel--text.labels_free_value");

    // Verifica que al menos el badge estaba visible (opcional)
    I.seeElement(this.firstVerAhoraBadge);
  }

  async selectLastEpisode() {
    // Espera que el botón "siguiente" del carrusel exista
    I.waitForElement(this.carruselNextButton, 10);

    // Selector del botón "siguiente" deshabilitado
    const disabledRightBtn =
      "div.episodes_section__container_vcard_right_icon.swiper-button-disabled";

    // Repite mientras NO exista el botón deshabilitado
    for (let i = 0; i < 30; i++) {
      // ← límite defensivo de 30 clicks
      const disabledVisible =
        (await I.grabNumberOfVisibleElements(disabledRightBtn)) > 0;
      if (disabledVisible) break;

      const visible =
        (await I.grabNumberOfVisibleElements(this.carruselNextButton)) > 0;
      if (!visible) break;

      I.click(this.carruselNextButton);
      I.wait(0.3); // deja tiempo para que se actualice el carrusel
    }

    // Selecciona el último episodio visible
    const lastEpisode = locate("div.episodes_section__container_vcard").last();
    I.waitForElement(lastEpisode, 10);
    I.click(lastEpisode);
  }
}

module.exports = new SeriesPage();
