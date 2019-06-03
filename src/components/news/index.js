import React, { useEffect } from "react";
import Img from "react-image";
import useIEXEventSource from "../../services/iex/useIEXEventSource";
import styled from "styled-components";
import moment from "moment";
import getDefImage from "./defaultImages";
import PanelItem from "./PanelItem";
import GridItem from "./GridItem";
import { outlined } from "./utils";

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
  ({ symbol, company: { sector }, options, outlined = '' }) => {
    const {
      title,
      css: { wrapper, view }
    } = options;

    const { data, setSymbol } = useIEXEventSource(
      "news",
      symbol,
      item => item,
      []
    );

    useEffect(() => {
      setSymbol(symbol);
    }, [symbol]);

    let actualData = [...data.reverse()];
    if (options.showNews) {
      actualData.splice(options.showNews);
    }
    console.log("News", outlined, options);
    return (
      <Wrapper css={wrapper} outlined={outlined==='wrapper'}>
        {title && (
          <Title
            css={options.css[view || "panel"].title}
            outlined={outlined==='title'}
          >
            {title}
          </Title>
        )}

        {symbol &&
          actualData.length &&
          actualData.map((d, i) =>
            options.view === "panel" ? (
              <PanelItem
                outlined={outlined}
                options={options}
                key={`news-${i}-${d.datetime}`}
                {...d}
                sector={{ sector }}
              />
            ) : (
              <GridItem
                options={options}
                outlined={outlined}
                key={`news-${i}-${d.datetime}`}
                {...d}
                sector={{ sector }}
              />
            )
          )}
      </Wrapper>
    );
  }
);

export default News;
