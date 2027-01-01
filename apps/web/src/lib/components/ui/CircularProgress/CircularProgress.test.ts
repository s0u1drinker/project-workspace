import '@testing-library/jest-dom/vitest';
import { render } from '@testing-library/svelte';
import { expect, it } from 'vitest';
import CircularProgress from './CircularProgress.svelte';

function renderProgress(value: number, max: number, text?: string) {
  const { getByRole } = render(CircularProgress, { value, max, text });

  return getByRole('progressbar');
}

describe('Компонент CircularProgress:', () => {
  it('показывает текущее значение и заполняет дугу пропорционально ему', () => {
    const chart = renderProgress(2, 3);
    expect(chart).toHaveTextContent(/^2$/);
    expect(chart).toHaveAttribute('stroke', 'hsl(100 75% 42%)');
    const arc = chart.querySelector('[stroke-dasharray]')!;
    expect(parseFloat(arc.getAttribute('stroke-dasharray')!)).toBeCloseTo(66.67);
  });

  it('показывает переданный текст, сохраняя заполнение и цвет дуги', async () => {
    const { getByRole, rerender } = render(CircularProgress, { value: 22, max: 35 });
    const chart = getByRole('progressbar');
    const stroke = chart.getAttribute('stroke');
    const arc = chart.querySelector('[stroke-dasharray]')!;
    const dasharray = arc.getAttribute('stroke-dasharray');

    await rerender({ text: '22/35' });
    expect(chart).toHaveTextContent(/^22\/35$/);
    expect(chart).toHaveAttribute('aria-valuetext', '22/35');
    expect(chart).toHaveAttribute('stroke', stroke);
    expect(arc).toHaveAttribute('stroke-dasharray', dasharray);
  });

  it.each([
    [0, 10],
    [-1, 10],
    [2, 0],
    [2, -1]
  ])('оставляет круг пустым при value=%i и max=%i', (value, max) => {
    const chart = renderProgress(value, max);
    expect(chart.textContent?.trim()).toBe(String(value));
    expect(chart).toHaveAttribute('stroke', 'hsl(0 75% 42%)');
    expect(chart.querySelector('[stroke-dasharray]')).toBeNull();
  });

  it.each([10, 11])('заполняет весь круг при value=%i и max=10', (value) => {
    const chart = renderProgress(value, 10);
    expect(chart.textContent?.trim()).toBe(String(value));
    expect(chart).toHaveAttribute('stroke', 'hsl(150 75% 42%)');
    expect(chart.querySelector('[stroke-dasharray]')).toHaveAttribute(
      'stroke-dasharray',
      '100 100'
    );
  });
});
