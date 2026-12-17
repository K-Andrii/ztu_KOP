import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

import Button from '@/components/atoms/Button/Button.jsx';
import Card from '@/components/atoms/Card/Card.jsx';
import { CHART_TYPES, DEFAULT_CHART_TYPE } from '@/constants/chart.js';
import { formatCompactNumber } from '@/helpers/chartHelpers.js';
import { formatNumber } from '@/helpers/statsHelpers.js';

import styles from './StatsChart.module.css';

const TOOLTIP_CONTENT_STYLE = {
  backgroundColor: 'var(--color-surface)',
  borderColor: 'var(--color-border)',
  borderRadius: 'var(--radius-sm)',
  color: 'var(--color-text)',
};

const TOOLTIP_LABEL_STYLE = {
  color: 'var(--color-text)',
  fontWeight: 600,
  marginBottom: '4px',
};

const CHART_MARGIN = {
  top: 12,
  right: 16,
  left: 8,
  bottom: 8,
};

export default function StatsChart({
  title,
  data = [],
  xKey,
  series = [],
  chartType = DEFAULT_CHART_TYPE,
  onChartTypeChange,
  emptyMessage = 'Немає даних для побудови графіка.',
}) {
  const isBar = chartType === CHART_TYPES.BAR;
  const isLine = chartType === CHART_TYPES.LINE;

  const barVariant = isBar ? 'primary' : 'ghost';
  const lineVariant = isLine ? 'primary' : 'ghost';

  function handleSelectType(nextType) {
    if (onChartTypeChange) {
      onChartTypeChange(nextType);
    }
  }

  let bodyContent = null;

  if (!Array.isArray(data) || data.length === 0) {
    bodyContent = (
      <div className={styles.emptyBox}>
        <p className={styles.emptyText}>{emptyMessage}</p>
      </div>
    );
  } else {
    let chartElement = null;

    if (isLine) {
      chartElement = (
        <LineChart data={data} margin={CHART_MARGIN}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
          <XAxis
            dataKey={xKey}
            stroke="var(--color-text-secondary)"
            tick={{ fill: 'var(--color-text-secondary)', fontSize: 12 }}
            tickLine={false}
          />
          <YAxis
            width={78}
            stroke="var(--color-text-secondary)"
            tick={{ fill: 'var(--color-text-secondary)', fontSize: 12 }}
            tickFormatter={formatCompactNumber}
            tickLine={false}
          />
          <Tooltip
            formatter={(value) => formatNumber(value)}
            contentStyle={TOOLTIP_CONTENT_STYLE}
            labelStyle={TOOLTIP_LABEL_STYLE}
          />
          <Legend />
          {series.map((item) => (
            <Line
              key={item.dataKey}
              type="monotone"
              dataKey={item.dataKey}
              name={item.label}
              stroke={item.color}
              strokeWidth={2.5}
              dot={false}
              activeDot={{ r: 5 }}
            />
          ))}
        </LineChart>
      );
    } else {
      chartElement = (
        <BarChart data={data} margin={CHART_MARGIN}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
          <XAxis
            dataKey={xKey}
            stroke="var(--color-text-secondary)"
            tick={{ fill: 'var(--color-text-secondary)', fontSize: 12 }}
            tickLine={false}
          />
          <YAxis
            width={78}
            stroke="var(--color-text-secondary)"
            tick={{ fill: 'var(--color-text-secondary)', fontSize: 12 }}
            tickFormatter={formatCompactNumber}
            tickLine={false}
          />
          <Tooltip
            cursor={{ fill: 'var(--color-surface-hover)' }}
            formatter={(value) => formatNumber(value)}
            contentStyle={TOOLTIP_CONTENT_STYLE}
            labelStyle={TOOLTIP_LABEL_STYLE}
          />
          <Legend />
          {series.map((item) => (
            <Bar
              key={item.dataKey}
              dataKey={item.dataKey}
              name={item.label}
              fill={item.color}
              radius={[4, 4, 0, 0]}
            />
          ))}
        </BarChart>
      );
    }

    bodyContent = (
      <div className={styles.chartBody}>
        <ResponsiveContainer width="100%" height={340}>
          {chartElement}
        </ResponsiveContainer>
      </div>
    );
  }

  return (
    <Card padding="lg" className={styles.card}>
      <div className={styles.header}>
        <h2 className={styles.title}>{title}</h2>
        <div className={styles.switcher}>
          <Button
            variant={barVariant}
            size="sm"
            onClick={() => handleSelectType(CHART_TYPES.BAR)}
          >
            Стовпчиковий
          </Button>
          <Button
            variant={lineVariant}
            size="sm"
            onClick={() => handleSelectType(CHART_TYPES.LINE)}
          >
            Лінійний
          </Button>
        </div>
      </div>

      {bodyContent}
    </Card>
  );
}
