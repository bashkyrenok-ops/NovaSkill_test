import { useLayoutEffect, useRef, useState } from "react";
import { periods, type Period } from "../data";

export default function LeadChart({ selected }: { selected: Period }) {
  const ref = useRef<SVGSVGElement>(null);
  const [width, setWidth] = useState(600);
  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) =>
      setWidth(entry.contentRect.width),
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  const top = 18,
    bottom = 158,
    height = bottom - top;
  const y = (value: number) => bottom - (value / 200) * height;
  return (
    <svg
      ref={ref}
      className="lead-chart"
      viewBox={`0 0 ${width} 190`}
      role="img"
      aria-label={`Контактов и заявок в день: ${periods.map((p) => `${p.name} ${p.warm} и ${p.hot}`).join(", ")}. Выбран ${selected.name}.`}
    >
      {[0, 50, 100, 150, 200].map((value) => (
        <g key={value}>
          <line
            x1="32"
            x2={width - 4}
            y1={y(value)}
            y2={y(value)}
            className="gridline"
          />
          <text x="22" y={y(value) + 4} textAnchor="end" className="axis-text">
            {value}
          </text>
        </g>
      ))}
      {periods.map((period, i) => {
        const x = 32 + ((width - 36) / 3) * (i + 0.5);
        const active = selected.id === period.id;
        return (
          <g key={period.id} data-selected={active}>
            <rect
              x={x - 30}
              y={y(period.warm)}
              width="40"
              height={(height * period.warm) / 200}
              rx="2"
              className={active ? "warm-bar selected-bar" : "warm-bar"}
            />
            <rect
              x={x + 16}
              y={y(period.hot)}
              width="18"
              height={(height * period.hot) / 200}
              rx="1"
              className="hot-bar"
            />
            <text
              x={x - 10}
              y={y(period.warm) - 7}
              textAnchor="middle"
              className={active ? "bar-value active-value" : "bar-value"}
            >
              {period.warm}
            </text>
            <text
              x={x + 25}
              y={y(period.hot) - 7}
              textAnchor="middle"
              className="bar-value"
            >
              {period.hot}
            </text>
            <text
              x={x}
              y="181"
              textAnchor="middle"
              className={active ? "month-label active-value" : "month-label"}
            >
              {period.name}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
