import React, { useState, useEffect } from "react";
import { getIEXUrl } from "./utils";

const style = {
  display: "flex",
  flex: 1,
  justifyContent: "center",
  alignItems: "center",
  height: "100%",
  minHeight: "300px",
  backgroundColor: "#FDD"
};

const IsAllowed = ({ children }) => {
  const [isAllowed, setIsAllowed] = useState(false);

  useEffect(() => {
    const request = async () => {
      try {
        const response = await fetch(
          getIEXUrl("account/isAllowed", "")
        ).finally(() => {});
        const data = await response.json();
        setIsAllowed(data.result);
      } catch (err) {}
    };
    request();
  }, []);

  if (!isAllowed) {
    return (
      <div style={ style }>
        <h2>Access not granted</h2>
      </div>
    );
  }
  return <React.Fragment>{children}</React.Fragment>;
};

export default IsAllowed;
