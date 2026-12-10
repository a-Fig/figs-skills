---
title: Apache ECharts, charts that move
area: Tools and libraries
tags: [charts, dataviz, 3d, animation, free]
added: 2026-12-09
---

# Apache ECharts, charts that move

A free charting library that covers almost any chart, including the showy ones: a bar-chart race ticking through the years, a spinning 3D globe at night, 3D bar fields you can orbit.

![frames](../media/apache-echarts-1.jpg)

**What it is.** A declarative chart library: you describe the chart as one options object and it renders to canvas or SVG, with animated transitions when the data changes. The reel shows a racing bar chart (bars reorder as a year counter in the corner runs 1918, 1920, 1938...), a dark globe with city lights, and a 3D bar landscape with a colour scale. The 3D charts and globe come from its companion, echarts-gl.

**Why it matters.** Most AI-built dashboards use the same flat default charts. When a chart is the point of the page, ECharts can make the data itself the moving moment (a race, a globe) with real data underneath, not a decorative animation.

**Where it fits.** Data stories, annual reports, "our growth" sections, live dashboards. Read the `dataviz` skill before designing any chart, and keep the 3D and race charts for the one hero chart: in everyday dashboards they hurt reading.

**Using it.** [echarts.apache.org](https://echarts.apache.org), with a large [examples gallery](https://echarts.apache.org/examples/) to start from. Free, Apache-2.0 (npm `echarts`, version 6 at the time of writing; `echarts-gl` for 3D and globes).

## Seen

- [Apache ECharts](https://echarts.apache.org), shown in @bendoescareer's reel "Five websites every vibe coder should know :)" (2026-11-25, around 0:20): https://www.instagram.com/p/DgKmsp3xCkv/
