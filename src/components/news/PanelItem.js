import React, { useEffect } from "react";
import styled from "styled-components";
import moment from "moment";
import getDefImage from "./defaultImages";
import { outlined, StyledDiv } from "./utils";

const Row = styled(StyledDiv).attrs({ className: "row" })`
  display: flex;
  ${outlined}
`;

const LeftColumn = styled(StyledDiv).attrs({
  'data-tip': ({ showTooltip }) => (Boolean(showTooltip) ? showTooltip : "")
})`
  width: ${({ showImg }) => (showImg ? "34%" : "100%")} ${outlined};
`;

const RightColumn = styled(StyledDiv).attrs({})`
  width: ${({ showImg }) => (showImg ? "66%" : "100%")} ${outlined};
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
  ${outlined}
`;
const ItemTitle = styled.div`
  display: flex;
  font-size: 24px;
  font-weight: 600;
  letter-spacing: -0.2px;
  word-break: break-word;
  align-items: start;
  ${outlined}
`;
const TitleLink = styled.a`
  display: inline-block;
  line-height: 28px;
  margin-right: auto;
  color: #262b3e;
  transition: color 0.35s ease;
  ${outlined}
`;

const InfoRow = styled.div`
  display: inline-flex;
  align-items: center;
  font-size: 16px;
  margin-top: 12px;
  min-height: 22px;
  z-index: 0;
  ${outlined}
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
  ${outlined}
`;

const InfoRowDate = styled.div`
  display: inline-block;
  vertical-align: middle;
  text-align: right;
  ${outlined}
`;

const ImgWrapper = styled.div`
  position: relative;
  margin: 20px 0 20px;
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
  margin-bottom: 14px;
  min-height: 28px;
  color: #262b3e;
  font-weight: 500;
  ${outlined}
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
  ${outlined}
`;

const PanelItem = React.memo(
  ({
    url,
    headline,
    symbol,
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
        panel: {
          row,
          leftColumn,
          imageWrapper,
          image: cssImage,
          rightColumn,
          itemWrapper,
          itemTitle,
          itemLink,
          infoRow,
          infoRowSymbol,
          infoRowDate,
          authorRow,
          descriptionRow
        }
      }
    } = options;
    useEffect(() => {
      showImg && setUseDefaultImage(true);
    }, [showImg]);
    let date = moment(datetime);
    date = date.format("MMMM Do YYYY");
    const altText = `${symbol} ${headline}`;
    return (
      <Row css={row} outlined={outlined === "row"}>
        {showImg && (
          <LeftColumn
            css={leftColumn}
            outlined={outlined === "leftColumn"}
            showTooltip={showTooltip && summary}
            showImg={showImg}
          >
            <ImgWrapper
              css={imageWrapper}
              outlined={outlined === "imageWrapper"}
            >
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
          </LeftColumn>
        )}
        <RightColumn
          css={rightColumn}
          outlined={outlined === "rightColumn"}
          showImg={showImg}
        >
          <ItemWrapper css={itemWrapper} outlined={outlined === "itemWrapper"}>
            <ItemTitle css={itemTitle} outlined={outlined === "itemTitle"}>
              <TitleLink
                href={url}
                target="_blank"
                css={itemLink}
                outlined={outlined === "itemLink"}
              >
                {headline}
              </TitleLink>
            </ItemTitle>
            <InfoRow css={infoRow} outlined={outlined === "infoRow"}>
              <InfoRowSymbol
                css={infoRowSymbol}
                outlined={outlined === "infoRowSymbol"}
              >
                {related}
                <InfoRowDate
                  css={infoRowDate}
                  outlined={outlined === "infoRowDate"}
                >
                  {date}
                </InfoRowDate>
              </InfoRowSymbol>
            </InfoRow>

            <AuthorRow css={authorRow} outlined={outlined === "authorRow"}>
              {source}
            </AuthorRow>
            <DescriptionRow
              css={descriptionRow}
              outlined={outlined === "descriptionRow"}
            >
              <p>{summary}</p>
            </DescriptionRow>
          </ItemWrapper>
        </RightColumn>
      </Row>
    );
  }
);

export default PanelItem;
