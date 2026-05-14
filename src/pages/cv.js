import { html, render } from "lit-html";
import { LitElement, css } from "lit-element";
import { headlineStyles } from "../styles";
import { PwCCvItemv } from "../components/cv-item";

customElements.define("cv-item", PwCCvItemv);
export class PwCv extends LitElement {
  constructor() {
    super();
  }

  static styles = [
    headlineStyles,
    css`
      section {
        font-family: default;
        padding: var(--spacer-lg);
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
      }
    `,
  ];

  render() {
    return html`<section name="introduction" class="container">
        <h1>Dagmar Cziok</h1>
        <span>Senior Software Engineer Frontend</span>
      </section>
      <section name="work-experience" class="container">
        <h2>Work Experience</h2>
        <cv-item>
          <div slot="timespan">2022 - today</div>
          <div slot="position">Senior Dev Engineer Frontend</div>
          <div slot="description">Ing Diba AG - Nürnberg, Germany</div>
        </cv-item>
        <cv-item>
          <div slot="timespan">2021 - 2022</div>
          <div slot="position">Software Development & UX Design</div>
          <div slot="description">NORIS-IB GmBH - Nürnberg, Germany</div>
        </cv-item>
        <cv-item>
          <div slot="timespan">2020 - 2021</div>
          <div slot="position">Fullstack Software Engineer</div>
          <div slot="description">NORIS-IB GmBH - Nürnberg, Germany</div>
        </cv-item>
        <cv-item>
          <div slot="timespan">2016 - 2024</div>
          <div slot="position">Freelancer</div>
          <div slot="description">
            Graphics, Photo- and Videography, Content
          </div>
        </cv-item>
      </section>
      <section name="formal-education">
        <h2>Formal Education</h2>

        <cv-item>
          <div slot="timespan">2021- 2022</div>
          <div slot="position">Usability Engineer (IHK)</div>
          <div slot="description">IHK Köln</div>
        </cv-item>
        <cv-item>
          <div slot="timespan">2018 - 2020</div>
          <div slot="position">Dual VET Computer Science Expert</div>
          <div slot="subtitle">Subject Area: Software Development</div>
          <div slot="description">
            IHK Nürnberg & NORIS-IB GmBH - Nürnberg, Germany
          </div>
        </cv-item>
        <cv-item>
          <div slot="timespan">2012 - 2017</div>
          <div slot="position">Bachelor of Arts</div>
          <div slot="description">
            University of Augsburg - Augsburg, Germany
          </div>
        </cv-item>
      </section> `;
  }
}
