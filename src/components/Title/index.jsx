import React from "react"
import styled from "styled-components"

const Wrapper = styled.h1`
  margin-bottom: 10px;
  font-size: ${props => props.size};
  font-weight: 700;
  line-height: 1.35;
  letter-spacing: -0.02em;
  color: ${props => props.theme.colors.text};
  word-break: keep-all;

  & > a {
    text-decoration: none;
    color: inherit;
    transition: all 0.2s;
  }

  & > a:hover {
    color: ${props => props.theme.colors.secondaryText};
  }
`

const Title = ({ size, children }) => {
  const sizes = {
    sm: "19px",
    md: "23px",
    bg: "25px",
  }

  return <Wrapper size={sizes[size]}> {children} </Wrapper>
}

export default Title
