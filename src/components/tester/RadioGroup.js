import React, { useState, useEffect, useMemo } from "react";
import styled from "styled-components";

const Input = styled.input`
  display: inline;
  min-height: 20px;
  margin-top: 10px;
  margin-bottom: 10px;
  padding-left: 20px;
  vertical-align: middle;
`;

const Label = styled.label`
  margin-left:0.1rem;
    margin-right: 1rem;
`;
/*import "./radioGroup.scss";


const Group = styled.div`
    display: flex;
    align-items: center;
    margin-bottom: 2em;
`;


const Input = styled.input`
    position: absolute;
    opacity: 0;
    z-index: -1;
`;

const Label = styled.label`
    position: relative;
    margin-right: 1em;
    padding-left: 2em;
    padding-right: 1em;
    line-height: 2;
    cursor: pointer;
     &:before {
    box-sizing: border-box;
    content: " ";
    position: absolute;
    top: 0.3em;
    left: 0;
    display: block;
    width: 1.4em;
    height: 1.4em;
    border: 2px solid white;
    border-radius: .25em;
    z-index: -1;
    border-radius: 1em;
  }
 &:before {

 ${({checked}) => {
        return checked ? `
        padding-left: 1em;
        color: $wisteria;
    &:before {
            top: 0;
            width: 100%;
            height: 2em;
            background: white;
        }
    ` : ''
    }

}

    `
&:before {
        box-sizing: border-box;
        content: " ";
        position: absolute;
        top: 0.3em;
        left: 0;
        display: block;
        width: 1.4em;
        height: 1.4em;
        border: 2px solid white;
        border-radius: .25em;
        z-index: -1;
    }


label,
    label::before {
    -webkit-transition: .25s all ease;
    -o-transition: .25s all ease;
    transition: .25s all ease;
}*/

export default React.memo(({ onChange, name, value, options }) => {
  return (
    <div className="group">
      {options.map((o, i) => (
        <React.Fragment>
          <Input
            type="radio"
            name={name}
            value={o.value}
            id={`${name}-${o.value}`}
            checked={value === o.value}
            onChange={onChange}
          />
          <Label htmlFor={`${name}-${o.value}`}>{o.label}</Label>
        </React.Fragment>
      ))}
    </div>
  );
});
