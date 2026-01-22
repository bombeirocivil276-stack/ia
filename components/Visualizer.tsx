
import React, { useEffect, useRef } from 'react';
// Import specific D3 functions to resolve type issues with the main namespace
import { select, range } from 'd3';

interface VisualizerProps {
  isPlaying: boolean;
}

const Visualizer: React.FC<VisualizerProps> = ({ isPlaying }) => {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    // Use the named import 'select' directly to fix: Property 'select' does not exist on type 'typeof import("d3")'
    const svg = select(svgRef.current);
    const width = 200;
    const height = 40;
    const barCount = 15;
    const barWidth = width / barCount - 4;

    svg.selectAll("*").remove();

    const g = svg.append("g");

    // Use the named import 'range' directly to fix: Property 'range' does not exist on type 'typeof import("d3")'
    const bars = g.selectAll("rect")
      .data(range(barCount))
      .enter()
      .append("rect")
      .attr("x", (d) => d * (barWidth + 4))
      .attr("width", barWidth)
      .attr("fill", "url(#barGradient)")
      .attr("rx", 2);

    // Gradient definition
    const defs = svg.append("defs");
    const gradient = defs.append("linearGradient")
      .attr("id", "barGradient")
      .attr("x1", "0%").attr("y1", "100%")
      .attr("x2", "0%").attr("y2", "0%");

    gradient.append("stop").attr("offset", "0%").attr("stop-color", "#818cf8");
    gradient.append("stop").attr("offset", "100%").attr("stop-color", "#c084fc");

    let animationFrame: number;

    const animate = () => {
      bars.transition()
        .duration(200)
        .attr("height", () => isPlaying ? Math.random() * height : 4)
        .attr("y", (d) => height - (isPlaying ? Math.random() * height : 4));

      animationFrame = requestAnimationFrame(animate);
    };

    if (isPlaying) {
      animate();
    } else {
      bars.attr("height", 4).attr("y", height - 4);
    }

    return () => cancelAnimationFrame(animationFrame);
  }, [isPlaying]);

  return (
    <div className="flex items-center">
      <svg ref={svgRef} width="200" height="40" className="opacity-80" />
    </div>
  );
};

export default Visualizer;
