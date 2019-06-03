import styled from "styled-components";

export const outlined = props => {

  return `
 ${props.outlined ?  "outline: #FA0 dotted 10px;z-index:1000" :''};
  ${props.css}
`;
};

export const StyledDiv = styled.div`
  ${props => props.css}
`;
export const StyledSpan = styled.span`
  ${props => props.css}
`;
export const StyledA = styled.a`
  ${props => props.css}
`;
export const StyledImg = styled.img`
  ${props => props.css}
`;
