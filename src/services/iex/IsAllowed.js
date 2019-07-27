import React, { useState, useEffect } from "react";
import { getIEXUrl } from "./utils";
import loadingImg from "../../assets/loading.gif";

const style = {
  display: "flex",
  flex: 1,
  justifyContent: "center",
  alignItems: "center",
  height: "100%",
  minHeight: "320px"
};

const IsAllowed = ({ children }) => {
  const [isAllowed, setIsAllowed] = useState(true);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const request = async () => {
      try {
        const response = await fetch(
          getIEXUrl("account/isAllowed", "")
        ).finally(() => {
          setLoading(false);
        });
        const data = await response.json();
        setIsAllowed(data.result);
      } catch (err) {}
    };
    request();
  }, []);
  if (loading) {
    return (
      <div style={style}>
        <img src={loadingImg} alt={"Loading..."} />
      </div>
    );
  }
  if (!isAllowed) {
    return (
      <div style={{ ...style, backgroundColor: "#FDD" }} >
        <h2>Access not granted</h2>
      </div>
    );
  }
  return <React.Fragment>{children}</React.Fragment>;
};

export default IsAllowed;
