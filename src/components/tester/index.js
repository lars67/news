import React, { useState, useCallback } from "react";
import _ from "lodash";
import News from "../../App";
import config from "../../config";
import styled from "styled-components";
import Editor from "./Editor";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTools } from "@fortawesome/free-solid-svg-icons";
import { faPalette } from "@fortawesome/free-solid-svg-icons";
import { faTable } from "@fortawesome/free-solid-svg-icons";
import { faPen, faFont, faChartArea } from "@fortawesome/free-solid-svg-icons";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import CodeEditor from "react-simple-code-editor";
import { highlight, languages } from "prismjs/components/prism-core";

import "prismjs/components/prism-clike";
import "prismjs/components/prism-markup";
import "prismjs/components/prism-javascript";
import "prismjs/components/prism-css";
import "prismjs/themes/prism.css";

import "react-tabs/style/react-tabs.css";
import "../../assets/bootstrap.css";
import "../../assets/bootstrap-grid.css";
const bkg = "#eee";

const TesterWrapper = styled.div`
background-color: ${bkg}
padding-left: 10px;
padding-right: 10px;
`;

const Wrapper = styled.div`
  color: #797979;
  background: ${bkg};
  font-family: "Lato", sans-serif;
  margin-bottom: 10px;
  height: 350px;
  overflow-y: scroll;
  border: 1px solid #bbb;
`;
const Container = styled.div`
  margin-right: 15px !important;
  margin-left: 10px !important;
`;
const Row = styled.div.attrs({
  className: ` row ${({ className }) => className}`
})`
  border-bottom: 1px solid #eff2f7;
  margin: 15px;
`;
const Label = styled.div.attrs({ className: "col-lg-3" })`
  text-align: right;
  margin-top: 0;
  margin-bottom: 0;
  padding-top: 7px;
  text-transform: capitalize;
  color: ${({ outlined }) => {
    return Boolean(outlined) ? "#080" : "#797979";
  }};
`;
const Input = styled.input`
  display: block;
  width: 100%;
  height: 34px;
  padding: 6px 12px;
  font-size: 14px;
  line-height: 1.428571429;
  color: #8e8e93;
  vertical-align: middle;
  background-color: #ffffff;
  border: 1px solid #c7c7cc;
  border-radius: 4px;
  -webkit-transition: border-color ease-in-out 0.15s,
    box-shadow ease-in-out 0.15s;
  transition: border-color ease-in-out 0.15s, box-shadow ease-in-out 0.15s;
`;
const Result = styled.textarea`
  width: 100%;
  height: 200px;
  margin-top: 10px;
  white-space: pre-wrap;
  background: transparent;
  resize: none;
  -webkit-user-select: text;
  -moz-user-select: text;
  -ms-user-select: text;
  user-select: text;
  letter-spacing: 1px;
  font-size: 15px;
  line-height: 19px;
  color: #8a8a8a;
  direction: ltr;
`;
const editors = {
  view: {
    options: [
      { label: "Panel", value: "panel" },
      { label: "Grid", value: "grid" }
    ]
  },
  showImg: {},
  showTooltip: {}
};

const getResult = options => {
  const cssNode = options.css[options.view];

  const css = Object.keys(cssNode)
    .filter(k => Boolean(cssNode[k]))
    .reduce(
      (acc, k) => ({
        ...acc,
        [k]: cssNode[k]
      }),
      {}
    );
  const root = Object.keys(options)
    .filter(k => k !== "css" && Boolean(options[k]))
    .reduce(
      (acc, k) => ({
        ...acc,
        [k]: options[k]
      }),
      {}
    );
  const opts = JSON.stringify({ ...root, css: { [options.view]: css } });
  return `
    <div id="${options.id}"></div>
    <script src="${config.iex.widgetUrl}/widget.js"></script>
    <script>createSoftCapitalWidget("News", "${options.id}", ${opts});</script>`;
};

const toLabel = s => s.split(/(?=[A-Z])/).join(" ");

const Tester = ({ options: startOptions }) => {
  const [options, setOptions] = useState(startOptions);
  const [outlined, setOutlined] = useState("");

  if (!options) {
    return null;
  }

  const handleChange = useCallback(
    (e, e2) => {
      const target = e.target ? e.target : e2.target;
      let newOptions = { ...options };
      newOptions = _.set(newOptions, target.name, target.value);
      setOptions(newOptions);
    },
    [options]
  );
  const handleOutlined = useCallback(
    key => {
      if (key === outlined) {
        setOutlined("");
      } else {
        setOutlined(key);
      }
    },
    [outlined, setOutlined]
  );

  return (
    <TesterWrapper>
        <h2>News Widget builder </h2>
      <Wrapper>
        <Container className="row">
          <div className="col-lg-12">
            <Tabs>
              <TabList>
                <Tab>
                  <FontAwesomeIcon icon={faTools} />
                  {" Parameters"}
                </Tab>
                <Tab>
                  <FontAwesomeIcon icon={faPen} />
                  {" CSS"}
                </Tab>
                <Tab>
                  <FontAwesomeIcon icon={faTable} />
                  {"  Result"}
                </Tab>
              </TabList>
              <TabPanel>
                {Object.keys(options)
                  .filter(k => k !== "css")
                  .map(key => (
                    <Row key={`par-${key}`}>
                      <Label>{toLabel(key)}</Label>
                      <div className="col-lg-9">
                        <Editor
                          onChange={handleChange}
                          name={key}
                          value={options[key]}
                          editor={editors[key]}
                        />
                      </div>
                    </Row>
                  ))}
              </TabPanel>
              <TabPanel>
                {Object.entries(options.css[options.view]).map(
                  ([key, option]) => (
                    <Row key={key}>
                      <Label
                        outlined={outlined === key}
                        onClick={() => handleOutlined(key)}
                      >
                        {toLabel(key)}
                      </Label>
                      <div className="col-lg-9">
                        <Input
                          type="text"
                          onChange={handleChange}
                          name={`css.${options.view}.${key}`}
                          value={option}
                        />
                      </div>
                    </Row>
                  )
                )}
              </TabPanel>
              <TabPanel>
                <CodeEditor
                  value={getResult(options)}
                  highlight={code =>
                    highlight(code, languages.markup, "markup")
                  }
                  padding={5}
                  style={{
                    fontFamily: '"Fira code", "Fira Mono", monospace',
                    fontSize: 13,
                    border: "1px solid #bbb"
                  }}
                />
              </TabPanel>
            </Tabs>
          </div>
        </Container>
      </Wrapper>
      <News options={options} outlined={outlined} symbol={options.symbol} />
    </TesterWrapper>
  );
};
export default Tester;
