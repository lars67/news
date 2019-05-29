const variables = {
  text: {
    color: "#131722",
    selected: "#5CA80B"
  },
  bkg: {
    color: "#FFFFFF",
    selected: "#ccffaa"
  }
};

const utils = {
  getTextColor: isActive =>
    isActive ? variables.text.selected : variables.text.color,
  getBkgColor: isActive =>
    isActive ? variables.bkg.selected : variables.bkg.color,
  iif: (trueValue, falseValue, valueName) => props =>
      props[valueName] ? trueValue : falseValue,



};

export default { ...variables, ...utils };
