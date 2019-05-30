import React, { useEffect } from "react";

import useIEXEventSource from "../../services/iex/useIEXEventSource";
import styled from "styled-components";
import moment from "moment";
import getDefImage from "./defaultImages";

const Wrapper = styled.div`
  background-color: #fff;
  flex-direction: column;
  flex: 1 0 auto;
  padding: 20px;
  font-family: Trebuchet MS, roboto, ubuntu, sans-serif;
`;

const ItemWrapper = styled.div`
  background-color: #fff;
  height: 100%;
  box-sizing: border-box;
  border-radius: 6px;
  box-shadow: 0 2px 4px 0 #c5cbce;
  display: flex;
  position: relative;
  flex-direction: column;
  flex: 1 0 auto;
  padding: 20px;
  overflow: hidden;
  min-height: 320px;
  font-weight: 400;
  margin-bottom: 10px;
`;
const ItemTitle = styled.div`
  display: flex;
  font-size: 24px;
  font-weight: 600;
  letter-spacing: -0.2px;
  word-break: break-word;
  align-items: start;
`;
const TitleLink = styled.a`
  display: inline-block;
  line-height: 28px;
  margin-right: auto;
  color: #262b3e;
  transition: color 0.35s ease;
`;

const InfoRow = styled.div`
  display: inline-flex;
  align-items: center;
  font-size: 16px;
  margin-top: 12px;
  min-height: 22px;
  z-index: 0;
`;

const InfoRowSymbol = styled.div`
  display: flex;
  width: 100%;
  max-width: 100%;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  color: #262b3e;
  justify-content: space-between;
`;

const InfoRowDate = styled.span`
  display: inline-block;
  vertical-align: middle;
  text-align: right;
`;

const ImgWrapper = styled.div`
  position: relative;
  margin: 20px 0 20px;

  user-select: none;
`;

const Img = styled.img`
  display: block;
  width: 100%;
  height: auto;
  box-sizing: border-box;
  border: 1px solid #e9eff2;
  border-radius: 3px;
`;

const AuthorRow = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 14px;
  min-height: 28px;
  color: #262b3e;
  font-weight: 500;
`;

const DescriptionRow = styled.div`
  position: relative;
  font-size: 15px;
  line-height: 24px;
  max-height: 96px;
  color: #4c525e;
  margin-bottom: 18px;
  overflow: hidden;
  cursor: pointer;
`;

const Title = styled.div`
  padding: 5px;
  color: #333;
  font-size: 26px;
  font-weight: 600;
  ${props=> props.css}
`;

const NewsItem = React.memo(
  ({ url, headline, related, datetime, image, source, summary, sector }) => {
    const [useDefaultImage, setUseDefaultImage] = React.useState(true);
    let date = moment(datetime);
    date = date.format("MMMM Do YYYY");
    return (
      <div className="row">
        <div className="col-lg-4 col-sm-12">
          <ImgWrapper>
            <a href={url} target="_blank">
              <Img
                src={image}
                onError={e => {
                  if (useDefaultImage) {
                    e.target.src = getDefImage(sector);
                    setUseDefaultImage(false);
                  }
                }}
              />
            </a>
          </ImgWrapper>
        </div>
        <div className="col-lg-8">
          <ItemWrapper>
            <ItemTitle>
              <TitleLink href={url} target="_blank">
                {headline}
              </TitleLink>
            </ItemTitle>
            <InfoRow>
              <InfoRowSymbol>
                {related}
                <InfoRowDate>{date}</InfoRowDate>
              </InfoRowSymbol>
            </InfoRow>

            <AuthorRow>{source}</AuthorRow>
            <DescriptionRow>
              <p>{summary}</p>
            </DescriptionRow>
          </ItemWrapper>
        </div>
      </div>
    );
  }
);

const News = React.memo(({ symbol, company: { sector } , options}) => {
  const  {title, css:{title:cssTitle}} = options;
  const { data, setSymbol } = useIEXEventSource(
    "news",
    symbol,
    item => item,
    []
  );

  useEffect(() => {
    setSymbol(symbol);
  }, [symbol]);

  return (
    <Wrapper>
      {title && <Title css={cssTitle}>{title}</Title>}

      {symbol &&
        data.length &&
        data
          .reverse()
          .map((d, i) => (
             <NewsItem
              key={`news-${i}-${d.datetime}`}
              {...d}
              sector={{ sector }}
            />
          ))}
    </Wrapper>
  );
});

export default News;
