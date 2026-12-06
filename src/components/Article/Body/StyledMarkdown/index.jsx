import styled from "styled-components"

const StyledMarkdown = styled.div`
  & {
    font-size: 17px;
    color: ${props => props.theme.colors.text};
    line-height: 1.85;
    letter-spacing: -0.003em;
    overflow: hidden;
  }

  & h1:first-child,
  & h2:first-child,
  & h3:first-child,
  & h4:first-child {
    margin-top: 0;
  }

  & > p,
  & > ul,
  & > ol,
  & table,
  & blockquote,
  & pre,
  & img,
  & .katex-display {
    margin-top: 0;
    margin-bottom: 26px;
  }

  & p {
    overflow-x: auto;
    word-break: keep-all;
    overflow-wrap: anywhere;

    ::-webkit-scrollbar {
      display: none;
    }
  }

  & h2,
  & h3,
  & h4,
  & h5,
  & h6 {
    margin: 11.2px 0 4.8px 0;
    font-weight: 700;
  }

  & h2 {
    margin-top: 72px;
    margin-bottom: 20px;
    font-size: 25px;
    line-height: 1.4;
    letter-spacing: -0.02em;
  }

  & h3 {
    margin-top: 48px;
    margin-bottom: 16px;
    font-size: 20px;
    letter-spacing: -0.015em;
  }

  & h4 {
    margin-top: 70px;
    margin-bottom: 15px;
    font-size: 17.6px;
  }

  & h5 {
    font-size: 16px;
  }

  & h6 {
    font-size: 14.4px;
  }

  & strong {
    font-weight: 700;
  }

  & em {
    font-style: italic;
  }

  & blockquote {
    padding: 18px 24px;
    border-left: 4px solid ${props => props.theme.colors.blockQuoteBorder};
    background-color: ${props => props.theme.colors.blockQuoteBackground};

    & *:last-child {
      margin-bottom: 0;
    }
  }

  & blockquote blockquote {
    margin-top: 24px;
  }

  & blockquote > p > code.language-text {
    background-color: ${props => props.theme.colors.inlineCodeBackgroundDarker};
  }

  & table {
    border-collapse: collapse;
  }

  & th {
    border-bottom: 2px solid ${props => props.theme.colors.border};
    font-weight: 700;
  }

  & td {
    border-top: 1px solid ${props => props.theme.colors.border};
    border-bottom: 1px solid ${props => props.theme.colors.border};
  }

  & td,
  th {
    padding: 8px;
  }

  & tr:first-child td {
    border-top: none;
  }

  & tr:nth-child(even) {
    background-color: ${props => props.theme.colors.tableBackground};
  }

  & tr:last-child td {
    border-bottom: none;
  }

  & *:not(pre) > code.language-text,
  & table code.language-text {
    position: relative;
    top: -1px;
    margin-right: 3px;
    padding: 3px 5px 3px 5px;
    font-size: 13px;
    background-color: ${props => props.theme.colors.inlineCodeBackground};
    font-weight: bold;
    color: ${props => props.theme.colors.text};
  }

  & h2 > code.language-text,
  & h3 > code.language-text,
  & h4 > code.language-text {
    font-size: inherit;
  }

  & tr:nth-child(even) code.language-text {
    background-color: ${props => props.theme.colors.inlineCodeBackgroundDarker};
  }

  & ul,
  & ol {
    padding-left: 25px;
  }

  & ol {
    list-style: decimal;
  }

  & ul {
    list-style: disc;
  }

  & ul ul {
    list-style: circle;
  }

  & ul ul ul {
    list-style: square;
  }

  & li {
    margin-bottom: 15px;
  }

  & li p {
    margin: 8px 0;
  }

  & pre {
    ::-webkit-scrollbar {
      height: 10px;
    }
    ::-webkit-scrollbar-track {
      background: ${props => props.theme.colors.scrollTrack};
    }

    ::-webkit-scrollbar-thumb {
      background: ${props => props.theme.colors.scrollHandle};
    }
  }

  & code[class*="language-"],
  & pre[class*="language-"] {
    font-size: 13.5px;
  }

  & img {
    display: block;
    margin-left: auto;
    margin-right: auto;
    max-width: 100%;
  }

  & figcaption {
    margin-top: 5px;
    text-align: center;
    color: #868e96;
    font-size: 12px;
    font-style: italic;
  }

  & hr {
    border: none;
    border-bottom: 1px solid ${props => props.theme.colors.border};
  }

  & a {
    color: ${props => props.theme.colors.accent};
    text-decoration: underline;
    text-decoration-thickness: 1px;
    text-underline-offset: 3px;
  }

  & a:hover {
    text-decoration-thickness: 2px;
  }

  /* 그림 캡션: 이미지 바로 다음 줄의 *그림 N. …* 문단 */
  & > p:has(> img) {
    margin-bottom: 6px;
  }

  /* 파이프라인 그림(흑백, 투명 바탕)은 밝은 바탕용이라 다크 테마에서 반전한다 */
  & img[src*="figure-"] {
    filter: ${props =>
      props.theme.name === "dark" ? "invert(0.9) hue-rotate(180deg)" : "none"};
  }

  & p > em:only-child {
    display: block;
    font-style: normal;
    font-size: 14px;
    line-height: 1.6;
    text-align: center;
    color: ${props => props.theme.colors.tertiaryText};
  }

  & p > img,
  & > p > a > img {
    margin-top: 8px;
  }
`

export default StyledMarkdown
