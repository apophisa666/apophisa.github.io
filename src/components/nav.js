// Import lit-html
import { html, render } from "lit-html";
import { LitElement, css } from "lit-element";

export class PwNavi extends LitElement {
  constructor() {
    super();
  }

  static styles = css`
    :host {
      display: flex;
      width: 100%;
      justify-content: center;
    }

    nav {
      background-color: var(--green);
      background: linear-gradient(100deg, var(--green), #e3edd0);
      min-height: 45px;
      display: flex;
      width: 100%;
      justify-content: center;

      ul {
        margin: 0;
        padding: 0 20px;
        display: flex;
        list-style-type: none;
        align-items: center;
        justify-content: center;
      }

      li {
        a {
          color: var(--default-fg);
          text-decoration: none;
          font-weight: 500;
          letter-spacing: 1px;
          padding: var(--spacer-sm) var(--spacer-md);
          border-radius: 20px;
          box-sizing: border-box;
          border: 2px solid transparent;
          white-space: nowrap;

          &:hover {
            font-weight: 700;
          }
          &:focus,
          &.active {
            font-weight: 700;
            color: var(--raspberry);

            &:focus-visible {
              outline: var(--vibrant) auto 1px;
            }
          }
        }
      }
    }
  `;

  navigate(ev) {
    const currentActive = this.shadowRoot.querySelector(".active");
    if (currentActive.name != ev.target.name) {
      currentActive.classList.remove("active");
      ev.target.classList.add("active");
      window.dispatchEvent(
        new CustomEvent("navigate", { detail: ev.target.name }),
      );
    }
  }

  render() {
    return html`<nav>
      <ul role="menubar">
        <li role="none">
          <a
            href="#cv"
            name="cv"
            role="menuitem"
            @click=${this.navigate}
            class="active"
            >Lebenslauf</a
          >
        </li>
        <li role="none">
          <a href="#legal" name="legal" role="menuitem" @click=${this.navigate}
            >Impressum</a
          >
        </li>
        <li role="none">
          <a
            href="https://github.com/apophisa666"
            target="_blank"
            role="menuitem"
            >GitHub</a
          >
        </li>
      </ul>
    </nav>`;
  }
}
