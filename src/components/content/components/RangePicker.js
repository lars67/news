import React from "react";
import styled from "styled-components";
import theme from "../../../assets/theme";
const Wrapper = styled.div`
    display: inline-flex;
    flex: 0 1 0%;
    height: 24px;
    color: ${theme.text.color}
    font-size: 14px;
    white-space: nowrap;
    cursor: default;
    margin-left: 60px
    
`;

const Item = styled.div`
  display: flex;
  align-items: center;
  padding: 0 7px;
  height: 100%;
  font-size: 14px;
  font-weight:${_ => theme.iif(600, 400, "isActive")}
  color: ${({ isActive }) => theme.getTextColor(isActive)};
  position: relative;
  cursor: pointer;
  z-index: 0;
  &:hover {
    background-color: ${theme.bkg.selected};
  }
`;

const ranges = ["1d", "1m", "3m", "6m", "ytd", "1y", "3y", "5y"];

const RangePicker = ({ range, onRange }) => (
  <Wrapper>
    {ranges.map(r => (
      <Item key={`range-${r}`} onClick={() => onRange(r)} isActive={r === range}>
        {r.toUpperCase()}
      </Item>
    ))}
  </Wrapper>
);

export default RangePicker;
