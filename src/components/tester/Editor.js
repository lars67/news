import React, { useState, useEffect, useMemo } from "react";
import styled from "styled-components";
import RadioGroup from "./RadioGroup";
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

export default React.memo(({ onChange, name, value, editor }) => {
  if (!editor) {
    return <Input type="text" onChange={onChange} name={name} value={value} />;
  }
  switch (name) {
    case "view":
      return (
        <RadioGroup
          name={name}
          options={editor.options}
          value={value}
          onChange={onChange}
        />
      );
  }
});
