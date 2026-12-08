import { zoomTooSmall } from './TimeSeriesChartBase';

describe('zoomTooSmall', () => {
  const week = 7 * 24 * 3600e3;
  it('drops a zoom that starts where it ends, or runs backwards', () => {
    expect(zoomTooSmall(1000, 1000, week)).toBe(true);
    expect(zoomTooSmall(2000, 1000, week)).toBe(true);
  });
  it('drops a sliver under 1% of the range shown', () => {
    expect(zoomTooSmall(0, week * 0.005, week)).toBe(true);
  });
  it('keeps a real choice', () => {
    expect(zoomTooSmall(0, 24 * 3600e3, week)).toBe(false);
  });
});
