import { html, render } from "lit-html";
import { LitElement, css } from "lit-element";
import { headlineStyles } from "../styles";

export class PwCCvItemv extends LitElement {
  constructor() {
    super();
  }

  static styles = [
    headlineStyles,
    css`
      article {
        font-family: default;
        padding: var(--spacer-lg);
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
      }
      p,
      span {
        text-align: center;
        font-size: 16pt;
      }
    `,
  ];

  render() {
    return html`<article>
      <span><slot name="timespan"></slot></span>
      <h3><slot name="position"></slot></h3>
      <span><slot name="subtitle"></slot></span>
      <p><slot name="description"></slot></p>
    </article>`;
  }
}
