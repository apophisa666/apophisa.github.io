import { css } from "lit-element";

export const headlineStyles = css`
  h1,
  h2,
  h3,
  h4,
  h5,
  h6 {
    font-family: "default";
    font-weight: 100;
    text-align: center;
  }
  h1 {
    font-size: 70px;
    color: var(--raspberry);
    letter-spacing: 5px;
    margin-bottom: var(--spacer-md);
    font-family: "headline";
  }

  h2 {
    font-size: 32px;
    color: var(--primary-fg);
    letter-spacing: 4px;
    margin-bottom: var(--spacer-md);
  }

  h3 {
    font-size: 24px;
    color: var(--raspberry);
    letter-spacing: 3px;
    margin-bottom: var(--spacer-md);
  }
`;
