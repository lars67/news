import React, { useState, useCallback } from "react";
import _ from "lodash";
import News from "../../App";
import styled from "styled-components";
import Editor from './Editor';

const bkg ='#eee';

const TesterWrapper= styled.div`
background-color: ${bkg}
padding-left: 10px;
padding-right: 10px;
`;

const Wrapper = styled.div`
  color: #797979;
  background: ${bkg};
  font-family: "Lato", sans-serif;
  margin-bottom: 10px;
  max-height: 300px;
  overflow-y: scroll;
  border: 1px solid #bbb;
`;
const Container = styled.div`

  margin-right: 15px!important;
  margin-left:10px!important;
`;
const Row = styled.div.attrs({
  className: ` row ${({ className }) => className}`
})`
  border-bottom: 1px solid #eff2f7;
  margin: 15px;
`;
const Label = styled.div.attrs({ className: "col-lg-2" })`
  text-align: right;
  margin-top: 0;
  margin-bottom: 0;
  padding-top: 7px;
  text-transform: capitalize;
  color: ${({outlined})=> { 
      return Boolean(outlined) ? '#080' :'#797979' }}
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

const editors = {
  view: {options: [{label:'Panel', value:'panel'}, {label:'Grid', value:'grid'}]}
};

const Tester = ({ options: startOptions }) => {
  const [options, setOptions] = useState(startOptions);
  const [outlined, setOutlined] = useState('')

  if (!options) {
    return null;
  }

  const handleChange = useCallback(
    e => {
      let newOptions = { ...options };
      newOptions = _.set(newOptions, e.target.name, e.target.value);
      setOptions(newOptions);
    },
    [options]
  );
  const handleOutlined = useCallback(
      (key)=> {
          if (key === outlined) {

              setOutlined('');
          } else {
              setOutlined(key)
          }
      }, [outlined, setOutlined]
  )
    console.log('Tester outlined', outlined);
  return (
    <TesterWrapper>
      <Wrapper>
        <Container className="row">
          <div className="col-lg-6">
            <Row className="offset-lg-2">
              <b>Parameters</b>
            </Row>
            {Object.keys(options)
              .filter(k => k !== "css")
              .map(key => (
                <Row>
                  <Label>{key}</Label>
                  <div className="col-lg-10">
                    <Editor onChange={handleChange} name={key}  value={options[key]} editor={editors[key]}/>
                  </div>
                </Row>
              ))}
          </div>
          <div
            className="col-lg-6"
         >
            <Row className="offset-lg-2">
              <b>CSS</b>
            </Row>

            {Object.entries(options.css[options.view]).map(([key, option]) => (
              <Row key={key}>
                <Label outlined={outlined === key} onClick={()=> handleOutlined(key)}>{key}</Label>
                <div className="col-lg-10">
                  <Input
                    type="text"
                    onChange={handleChange}
                    name={`css.${options.view}.${key}`}
                    value={option}
                  />
                </div>
              </Row>
            ))}
          </div>
        </Container>
      </Wrapper>
      <News options={options} outlined={outlined} />
    </TesterWrapper>
  );
};
export default Tester;
