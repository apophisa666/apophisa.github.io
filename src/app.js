// Import lit-html
import { html, render } from "lit-html";
import { LitElement, css } from "lit-element";
import { PwNavi } from "./components/nav.js";
import { PwLegal } from "./pages/legal.js";
import { headlineStyles } from "./styles.js";
import { PwCv } from "./pages/cv.js";

customElements.define("pw-nav", PwNavi);
customElements.define("pw-legal", PwLegal);
customElements.define("pw-cv", PwCv);

export default class PwApp extends LitElement {
  constructor() {
    super();
    this.activeRoute = "cv";
  }

  firstUpdated() {
    window.addEventListener("navigate", (ev) => {
      this.activeRoute = ev.detail;
    });
  }

  static properties = {
    activeRoute: { type: String },
  };

  static styles = [
    headlineStyles,
    css`
      .container {
        margin: 0 auto;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
      }
    `,
  ];

  render() {
    let content;
    switch (this.activeRoute) {
      case "cv":
        content = html`<pw-cv></pw-cv>`;
        break;
      case "legal":
        content = html`<pw-legal></pw-legal>`;
    }
    return html`
      <pw-nav></pw-nav>
      ${content}
    `;
  }
}
