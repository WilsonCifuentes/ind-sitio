// Gráficos de las demos (datos ficticios). Se cargan solo cuando la galería aparece en pantalla.

  import * as echarts from 'echarts/core';
  import { BarChart, LineChart } from 'echarts/charts';
  import { GridComponent, TooltipComponent, LegendComponent, MarkLineComponent } from 'echarts/components';
  import { SVGRenderer } from 'echarts/renderers';

  echarts.use([BarChart, LineChart, GridComponent, TooltipComponent, LegendComponent, MarkLineComponent, SVGRenderer]);

  const azul = '#0070C0';
  const marino = '#0B2545';
  const gris = '#9FB3C8';
  const verde = '#1E9E6A';
  const rojo = '#D9534F';
  const base = {
    textStyle: { fontFamily: 'Inter, system-ui, sans-serif', color: '#52627a' },
    grid: { left: 44, right: 14, top: 36, bottom: 28 },
    tooltip: { trigger: 'axis' as const },
    legend: { top: 0, itemWidth: 12, itemHeight: 8, textStyle: { fontSize: 11 } },
  };
  const meses = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun'];

  function iniciar(id: string, opciones: echarts.EChartsCoreOption) {
    const el = document.getElementById(id);
    if (!el) return;
    const grafico = echarts.init(el, undefined, { renderer: 'svg' });
    grafico.setOption({ ...base, ...opciones });
    new ResizeObserver(() => grafico.resize()).observe(el);
  }

export function iniciarDemos() {
  iniciar('demo-ventas', {
    xAxis: { type: 'category', data: meses, axisTick: { show: false } },
    yAxis: { type: 'value', axisLabel: { formatter: (v: number) => `${v / 1000}k` }, splitLine: { lineStyle: { color: '#eef2f7' } } },
    series: [
      { name: 'Venta real', type: 'bar', data: [182000, 171000, 205000, 198000, 221000, 236000], itemStyle: { color: azul, borderRadius: [4, 4, 0, 0] } },
      { name: 'Presupuesto', type: 'line', data: [175000, 180000, 195000, 200000, 210000, 225000], smooth: true, itemStyle: { color: marino }, lineStyle: { width: 2 } },
      { name: 'Año anterior', type: 'line', data: [160000, 158000, 176000, 181000, 190000, 199000], smooth: true, itemStyle: { color: gris }, lineStyle: { type: 'dashed' } },
    ],
  });

  const etapas = ['Moldeo', 'Carga', 'Descarga', 'Faltante PP', 'Faltante PT'];
  const merma = [1.9, 5.4, 9.8, 3.1, 1.2];
  const meta = [5, 5, 10, 5, 5];
  iniciar('demo-merma', {
    tooltip: { trigger: 'axis', valueFormatter: (v: number) => `${v} %` },
    grid: { left: 82, right: 18, top: 36, bottom: 24 },
    xAxis: { type: 'value', axisLabel: { formatter: '{value} %' }, splitLine: { lineStyle: { color: '#eef2f7' } } },
    yAxis: { type: 'category', data: etapas, inverse: true, axisTick: { show: false } },
    series: [
      {
        name: 'Merma', type: 'bar', barWidth: 14,
        data: merma.map((v, i) => ({ value: v, itemStyle: { color: v > meta[i] * 0.9 ? rojo : verde, borderRadius: [0, 4, 4, 0] } })),
      },
      { name: 'Meta', type: 'line', data: meta, symbol: 'diamond', symbolSize: 9, lineStyle: { opacity: 0 }, itemStyle: { color: marino } },
    ],
  });

  iniciar('demo-nps', {
    xAxis: { type: 'category', data: meses, axisTick: { show: false } },
    yAxis: [
      { type: 'value', name: 'NPS', min: -40, max: 100, interval: 20, splitLine: { lineStyle: { color: '#eef2f7' } } },
      { type: 'value', name: 'Resp.', position: 'right', min: 0, max: 70, interval: 10, splitLine: { show: false } },
    ],
    grid: { left: 44, right: 40, top: 40, bottom: 28 },
    series: [
      { name: 'Respuestas', type: 'bar', yAxisIndex: 1, data: [18, 24, 31, 29, 35, 40], itemStyle: { color: '#cfe3f4', borderRadius: [4, 4, 0, 0] } },
      { name: 'NPS', type: 'line', data: [-25, 4, 31, 52, 71, 80], smooth: true, symbolSize: 8, itemStyle: { color: azul }, lineStyle: { width: 3 } },
    ],
  });
}
