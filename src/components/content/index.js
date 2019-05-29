import React, {useContext, useEffect, useState} from "react";

import styled from "styled-components";

import Intraday from "./intraday";
import History from "./history";
import RangePicker from "./components/RangePicker";
import './index.css';

const ContentWrapper = styled.div`
  padding: 3px 0;
  width: 100%;
`;

const Wrapper = styled.div`
  display: flex;
  width: 100%;
  flex-direction: column;
  background-color: #fff;
`;

const Switcher = styled.div`
  display: flex;
  margin: 10px;
  flex-direction: row;
`;
const Content = ({symbol='INTC'}) => {
 const [range, setRange] = useState("1y");

   return (
    <ContentWrapper>
      <div className="row chart-test">aaaaaaaaaaa
        <div className="col-sm-12">
          <Wrapper>
            {range === "1d" ? (
              <Intraday symbol={symbol} />
            ) : (
              <History symbol={symbol} range={range} />
            )}
            <RangePicker range={range} onRange={r => setRange(r)} />
          </Wrapper>


        </div>
      </div>
    </ContentWrapper>
  );
};
export default Content;
