import * as d3 from 'd3';

/**
 * Creates a bar chart SVG from the provided dataset
 * @param {Array} data - Array of objects with 'name' and 'value' properties
 * @param {Object} options - Chart configuration options
 * @returns {string} SVG string
 */
export function createBarChart(data, options = {}) {
  const {
    width = 600,
    height = 400,
    marginTop = 20,
    marginRight = 20,
    marginBottom = 30,
    marginLeft = 40,
    xLabel = '',
    yLabel = 'Value',
    color = 'steelblue'
  } = options;

  // Create scales
  const x = d3.scaleBand()
    .domain(data.map(d => d.name))
    .range([marginLeft, width - marginRight])
    .padding(0.1);

  const y = d3.scaleLinear()
    .domain([0, d3.max(data, d => d.value)])
    .nice()
    .range([height - marginBottom, marginTop]);

  // Create SVG string using D3
  const svg = d3.create("svg")
    .attr("width", width)
    .attr("height", height)
    .attr("viewBox", [0, 0, width, height])
    .attr("style", "max-width: 100%; height: auto;");

  // Add bars
  svg.append("g")
    .attr("fill", color)
    .selectAll("rect")
    .data(data)
    .join("rect")
    .attr("x", d => x(d.name))
    .attr("y", d => y(d.value))
    .attr("height", d => y(0) - y(d.value))
    .attr("width", x.bandwidth());

  // Add x-axis
  svg.append("g")
    .attr("transform", `translate(0,${height - marginBottom})`)
    .call(d3.axisBottom(x));

  // Add y-axis
  svg.append("g")
    .attr("transform", `translate(${marginLeft},0)`)
    .call(d3.axisLeft(y));

  // Add y-axis label
  if (yLabel) {
    svg.append("text")
      .attr("transform", "rotate(-90)")
      .attr("y", 0)
      .attr("x", 0 - (height / 2))
      .attr("dy", "1em")
      .style("text-anchor", "middle")
      .text(yLabel);
  }

  // Return the SVG node
  return svg.node();
}

/**
 * Creates a line chart SVG from the provided dataset
 * @param {Array} data - Array of objects with 'x' and 'y' properties
 * @param {Object} options - Chart configuration options
 * @returns {SVGElement} SVG element
 */
export function createLineChart(data, options = {}) {
  const {
    width = 600,
    height = 400,
    marginTop = 20,
    marginRight = 20,
    marginBottom = 30,
    marginLeft = 40,
    color = 'steelblue',
    strokeWidth = 2
  } = options;

  // Create scales
  const x = d3.scaleLinear()
    .domain(d3.extent(data, d => d.x))
    .range([marginLeft, width - marginRight]);

  const y = d3.scaleLinear()
    .domain([0, d3.max(data, d => d.y)])
    .nice()
    .range([height - marginBottom, marginTop]);

  // Create line generator
  const line = d3.line()
    .x(d => x(d.x))
    .y(d => y(d.y));

  // Create SVG
  const svg = d3.create("svg")
    .attr("width", width)
    .attr("height", height)
    .attr("viewBox", [0, 0, width, height])
    .attr("style", "max-width: 100%; height: auto;");

  // Add line path
  svg.append("path")
    .datum(data)
    .attr("fill", "none")
    .attr("stroke", color)
    .attr("stroke-width", strokeWidth)
    .attr("d", line);

  // Add x-axis
  svg.append("g")
    .attr("transform", `translate(0,${height - marginBottom})`)
    .call(d3.axisBottom(x));

  // Add y-axis
  svg.append("g")
    .attr("transform", `translate(${marginLeft},0)`)
    .call(d3.axisLeft(y));

  return svg.node();
}

// Export default object with all visualization functions
export default {
  createBarChart,
  createLineChart
};
