import React from "react";
import styled from "styled-components";
import moment from "moment";
import getDefImage from "./defaultImages";
import { outlined, StyledDiv } from "./utils";

const Row = styled(StyledDiv).attrs({
  'data-tip': ({ showTooltip }) => (Boolean(showTooltip) ? showTooltip : "")
})`
  display: flex;
  flex-direction: row;
  align-items: center;
  ${outlined}
`;

const TitleLink = styled.a`
  margin: 0 5px;
  flex: 1;
  color: #262b3e;
  transition: color 0.35s ease;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: no-wrap;
  ${outlined}
`;

const InfoRowDate = styled.div`
  display: inline-block;
  vertical-align: middle;
  margin: 0 5px;
  width: 120px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: no-wrap;
  ${outlined}
`;

const ImgWrapper = styled.div`
  position: relative;
  margin: 2px;
  width: 100px;
  user-select: none;
  ${outlined}
`;

const Image = styled.img`
  display: block;
  width: 100%;
  height: auto;
  box-sizing: border-box;
  border: 1px solid #e9eff2;
  border-radius: 3px;
  ${outlined}
`;

const AuthorRow = styled.div`
  display: flex;
  align-items: center;
  text-align: right;

  color: #262b3e;
  font-weight: 500;
  margin: 0 5px;
  width: 100px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: no-wrap;
  ${outlined}
`;

const GridItem = React.memo(
  ({
    symbol,
    url,
    headline,
    related,
    datetime,
    image,
    source,
    summary,
    sector,
    options,
    outlined
  }) => {
    const [useDefaultImage, setUseDefaultImage] = React.useState(true);
    const {
      showImg,
      showTooltip,
      css: {
        row,
        imageWrapper,
        image: cssImage,

        itemLink,

        infoRowDate
      }
    } = options;
    let date = moment(datetime);
    date = date.format("MMMM Do YYYY");
    const altText = `${symbol} ${headline}`;
    return (
      <Row
        css={row}
        outlined={outlined === "row"}
        showTooltip={showTooltip && summary}
      >
        {showImg && (
          <ImgWrapper css={imageWrapper} outlined={outlined === "imageWrapper"}>
            <a href={url} target="_blank" rel="noopener noreferrer">
              <Image
                css={cssImage}
                outlined={outlined === "cssImage"}
                src={image}
                alt={altText}
                onLoad={e => {
                  console.log("===>", e.target.src);
                }}
                onError={e => {
                  if (useDefaultImage) {
                    e.target.src = getDefImage(sector);
                    setUseDefaultImage(false);
                  }
                }}
              />
            </a>
          </ImgWrapper>
        )}
        <InfoRowDate css={infoRowDate} outlined={outlined === "infoRowDate"}>
          {date}
        </InfoRowDate>
        <TitleLink
          href={url}
          target="_blank"
          css={itemLink}
          outlined={outlined === "itemLink"}
        >
          {headline}
        </TitleLink>

        <AuthorRow>{source}</AuthorRow>
      </Row>
    );
  }
);

export default GridItem;
