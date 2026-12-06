import React from "react"

// 한글 본문 글꼴 Pretendard (필요한 글자만 내려받는 dynamic subset)
export const onRenderBody = ({ setHeadComponents }) => {
  setHeadComponents([
    <link
      key="pretendard"
      rel="stylesheet"
      crossOrigin="anonymous"
      href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
    />,
  ])
}
