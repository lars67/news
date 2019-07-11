import React, { useEffect, useLayoutEffect } from "react";
import useIEXEventSource from "../../services/iex/useIEXEventSource";
import styled from "styled-components";
import PanelItem from "./PanelItem";
import GridItem from "./GridItem";
import { outlined } from "./utils";
import ReactTooltip from "react-tooltip";
import loadingImg from "../../assets/loading.gif";

const Loading = styled.div`
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  z-index: 5;
`;

const Title = styled.div`
  padding: 5px;
  color: #333;
  font-size: 26px;
  font-weight: 600;
  ${outlined}
`;

const Wrapper = styled.div`
  background-color: #fff;
  flex-direction: column;
  flex: 1 0 auto;
  padding: 20px;
  font-family: Trebuchet MS, roboto, ubuntu, sans-serif;
  ${outlined}
`;

const News = React.memo(
  ({ company: { sector }, symbol, options, outlined = "" }) => {
    const {
      title,
      view,
      css: { wrapper }
    } = options;

    const { data, setSymbol, loading } = useIEXEventSource(
      "news",
      symbol,
      item => item,
      [symbol]
    );

    useEffect(() => {
      setSymbol(symbol);
    }, [symbol]);

    let actualData = [...data].reverse();
    if (options.showNews) {
      actualData.splice(options.showNews);
    }

    useLayoutEffect(() => {
      ReactTooltip && ReactTooltip.rebuild();
    });

    return (
      <Wrapper css={wrapper} outlined={outlined === "wrapper"}>
        {title && (
          <Title
            css={options.css[view || "panel"].title}
            outlined={outlined === "title"}
          >
            {title}
          </Title>
        )}
        {loading ? (
          <Loading>
            <img src={loadingImg} alt={"Loading"} />
          </Loading>
        ) : (
          actualData.map((d, i) =>
            options.view === "panel" ? (
              <PanelItem
                outlined={outlined}
                options={options}
                key={`news-${i}-${d.datetime}`}
                {...d}
                sector={{ sector }}
                symbol={symbol}
              />
            ) : (
              <GridItem
                options={options}
                outlined={outlined}
                key={`news-${i}-${d.datetime}`}
                {...d}
                sector={{ sector }}
                symbol={symbol}
              />
            )
          )
        )}

        <ReactTooltip
          getContent={dataTip =>
            dataTip ? <div style={{ width: "500px" }}>{dataTip}</div> : null
          }
        />
      </Wrapper>
    );
  }
);

export default News;
