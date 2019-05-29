import React from "react";
import PropTypes from "prop-types";

import { format } from "d3-format";
import { timeFormat } from "d3-time-format";


import { ChartCanvas, Chart } from "react-stockcharts";
import {
  CandlestickSeries,
  BarSeries,
  MACDSeries,
  AreaSeries
} from "react-stockcharts/lib/series";
import { XAxis, YAxis } from "react-stockcharts/lib/axes";
import {
  CrossHairCursor,
  EdgeIndicator,
  MouseCoordinateY,
  MouseCoordinateX,
  MouseCoordinateXV2
} from "react-stockcharts/lib/coordinates";
import { LabelAnnotation, Label, Annotate } from "react-stockcharts/lib/annotation";

import { discontinuousTimeScaleProvider } from "react-stockcharts/lib/scale";
import { OHLCTooltip, MACDTooltip } from "react-stockcharts/lib/tooltip";
import { macd } from "react-stockcharts/lib/indicator";

import { fitWidth } from "react-stockcharts/lib/helper";
import {
  InteractiveYCoordinate,
  DrawingObjectSelector
} from "react-stockcharts/lib/interactive";
import { getMorePropsForChart } from "react-stockcharts/lib/interactive/utils";
import { head, last, toObject } from "react-stockcharts/lib/utils";
import { saveInteractiveNodes, getInteractiveNodes } from "./interactiveutils";
import { createVerticalLinearGradient, hexToRGBA } from "react-stockcharts/lib/utils";


import { curveMonotoneX } from "d3-shape";

import AutoSizer from "react-virtualized-auto-sizer";

function round(number, precision = 0) {
  const d = Math.pow(10, precision);
  return Math.round(number * d) / d;
}



const 	crossHireAppearance ={
  stroke: "#006000",
  opacity: 0.7,
  strokeDasharray: "ShortDash"
}

const canvasGradient = createVerticalLinearGradient([
  { stop: 0, color: hexToRGBA("#b5ffd0", 0.2) },
  { stop: 0.7, color: hexToRGBA("#6ffca4", 0.4) },
  { stop: 1, color: hexToRGBA("#42f486", 0.8) },
]);

class CandleStickChartWithInteractiveYCoordinate extends React.Component {
  constructor(props) {
    super(props);
    this.onKeyPress = this.onKeyPress.bind(this);

    this.saveCanvasNode = this.saveCanvasNode.bind(this);



    this.state = {
      enableInteractiveObject: false,


    };
  }
  saveCanvasNode(node) {
    this.canvasNode = node;
  }



  componentDidMount() {
    document.addEventListener("keyup", this.onKeyPress);
  }
  componentWillUnmount() {
    document.removeEventListener("keyup", this.onKeyPress);
  }

  onKeyPress(e) {
    const keyCode = e.which;
    switch (keyCode) {

      case 27: {
        // ESC
        this.node.terminate();
        this.canvasNode.cancelDrag();
        this.setState({
          enableInteractiveObject: false
        });
        break;
      }
      case 68: // D - Draw drawing object
      case 69: {
        // E - Enable drawing object
        this.setState({
          enableInteractiveObject: true
        });
        break;
      }
    }
  }
  render() {
    const macdCalculator = macd()
      .options({
        fast: 12,
        slow: 26,
        signal: 9
      })
      .merge((d, c) => {
        d.macd = c;
      })
      .accessor(d => d.macd);

    const { type, data: initialData, width, ratio, height, symbol } = this.props;
    const calculatedData = macdCalculator(initialData);
    const xScaleProvider = discontinuousTimeScaleProvider.inputDateAccessor(
      d => d.date
    );

    const { data, xScale, xAccessor, displayXAccessor } = xScaleProvider(
      calculatedData
    );

    const start = xAccessor(last(data));
    const end = xAccessor(data[Math.max(0, data.length - 150)]);
    const xExtents = [start, end];

    const margin = {left: 70, right: 70, top:20, bottom: 30};
    var gridHeight = height - margin.top - margin.bottom;
    var gridWidth = width - margin.left - margin.right;

    var showGrid = true;
    var yGrid = showGrid ? {
      innerTickSize: -1 * gridWidth,
      tickStrokeDasharray: 'Solid',
      tickStrokeOpacity: 0.2,
      tickStrokeWidth: 1
    } : {};
    var xGrid = showGrid ? {
      innerTickSize: -1 * gridHeight,
      tickStrokeDasharray: 'Solid',
      tickStrokeOpacity: 0.2,
      tickStrokeWidth: 1
    } : {};
    // console.log(this.state)
    return (
      <AutoSizer>
        {({ height, width }) => (
          <ChartCanvas
            ref={this.saveCanvasNode}
            width={width}
            height={height}
            ratio={ratio}
            margin={margin}
            type={type}
            seriesName={symbol}
            data={data}
            xScale={xScale}
            xAccessor={xAccessor}
            displayXAccessor={displayXAccessor}
            xExtents={xExtents}
            stroke="#bbbbbb"
          >
            <Label x={(width - 140) / 2} y={30}
                   fontSize={30} text={symbol} />

            <Chart
              id={1}
              //height={Math.round(0.7 * height)}
              yExtents={[d => [d.high, d.low]]}
              padding={{ top: 10, bottom: 20 }}
            >
              <XAxis
                axisAt="bottom"
                orient="bottom"
                showTicks={false}
                outerTickSize={0}
                {...xGrid}
              />
              <YAxis
                axisAt="right"
                orient="right"
                ticks={5}
                tickStroke="#bbbbbb"
                stroke={"#bbbbbb"}
                {...yGrid}
              />
              <MouseCoordinateY
                at="right"
                orient="right"
                displayFormat={format(".2f")}
              />

              {/*<CandlestickSeries

                  stroke={d => d.close > d.open ? "#6BA583" : "#DB0000"}
                  wickStroke={d => d.close > d.open ? "#6BA583" : "#DB0000"}
                  fill={d => d.close > d.open ? "#6BA583" : "#DB0000"} />

              />*/}
              <AreaSeries
                  yAccessor={d => d.close}
                  fill="url(#MyGradient)"
                  strokeWidth={2}
                  stroke={'#006000'}
                  interpolation={curveMonotoneX}
                  canvasGradient={canvasGradient}
              />
              <EdgeIndicator
                itemType="last"
                orient="right"
                edgeAt="right"
                yAccessor={d => d.close}
                fill={d => (d.close > d.open ? "#6BA583" : "#FF0000")}
              />

              <OHLCTooltip origin={[-40, 0]} />


            </Chart>
            <Chart
              id={2}
              height={Math.round(0.3 * height)}
              yExtents={[d => d.volume]}
              origin={(w, h) => [0, h - Math.round(height * 0.3)]}
            >
              <YAxis
                axisAt="left"
                orient="left"
                ticks={5}
                tickFormat={format(".2s")}
                tickStroke="#bbbbbb"
                stroke={"#bbbbbb"}
              />

              <MouseCoordinateY
                at="left"
                orient="left"
                displayFormat={format(".4s")}
              />
              <MouseCoordinateX
                  at="bottom"
                  orient="bottom"
                  displayFormat={timeFormat("%d %H:%M")}
              />
              <BarSeries
                yAccessor={d => d.volume}
                fill={d => (d.close > d.open ? "#6BA583" : "#FF0000")}
              />
            </Chart>

            <CrossHairCursor {...crossHireAppearance}/>

          </ChartCanvas>
        )}
      </AutoSizer>
    );
  }
}

CandleStickChartWithInteractiveYCoordinate.propTypes = {
  data: PropTypes.array.isRequired,
  width: PropTypes.number.isRequired,
  ratio: PropTypes.number.isRequired,
  type: PropTypes.oneOf(["svg", "hybrid"]).isRequired
};

CandleStickChartWithInteractiveYCoordinate.defaultProps = {
  type: "svg"
};

const CandleStickChart = fitWidth(CandleStickChartWithInteractiveYCoordinate);

export default CandleStickChart;
