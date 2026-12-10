# Time series chart with bands and step lines, for Perses

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://github.com/pulzar-net/perses-timeseries-panel/releases/latest/download/preview-dark.png">
  <img alt="The PulzrTimeSeriesChart panel: two cold room temperatures over 24 hours, with the target band and the compressor's running time behind them" src="https://github.com/pulzar-net/perses-timeseries-panel/releases/latest/download/preview-light.png">
</picture>

Perses's [time series chart](https://github.com/perses/plugins/tree/main/timeserieschart), as the panel `PulzrTimeSeriesChart`, with eight additions:

- **Line interpolation**: `linear`, `smooth`, `stepBefore` or `stepAfter`, for the whole panel (`visual.lineInterpolation`) or one query (`querySettings[].lineInterpolation`). A setpoint or a mode is a step line.
- **Calendar steps**: a query whose points are calendar days, weeks or months (local midnights) is drawn where its points are. Perses lays every point on the range's start plus a whole number of steps, so across a clock change (a 23- or 25-hour day) or in a 31-day month a point moved to the next step and the line broke before it. Here a point keeps its own time, and the line breaks only where a whole step is missing. A query of months gives the longest month, 31 days, as its step.
- **Bars and lines together**: `querySettings[].display` draws one query as bars and another as a line over them, whatever `visual.display` says; `querySettings[].axis: right` gives a query its own scale on the right even in the panel's unit (permits sold as bars, permits active as a line), and `axis: hidden` its own scale with no axis drawn.
- **Shading**: `querySettings[].display: shade` draws an on/off query as shading the full height of the chart wherever a series is above zero, from each point to the next, behind the lines, in the series' color at its `areaOpacity` (0.2 by default): a heater's running time under the temperature. The legend names it, with no values, and the tooltip leaves it out.
- **Bar width**: `visual.maxBarWidth` keeps bars at most so many px wide, as a week of daily bars should not fill the chart.
- **Bands**: a query's two series labelled `band: lo` and `band: hi` are drawn as one filled area instead of two lines, in the color of the query's first series, at `visual.bandOpacity` (0.15 by default). The tooltip and legend leave the band out. The [Pulzr Net datasource](https://github.com/pulzar-net/perses-pulzr-datasource) labels a target band this way.
- **Every value on hover**: `tooltip.mode: all` lists every series' value at the hovered time, highest first, instead of only the series near the cursor. A band's edges, annotations and exemplars are left out.
- **Touch**: on a screen read by touch alone (a phone), a drag that starts on the chart scrolls the page instead of zooming the board's time range, a sideways drag scrubs with the values pinned at the top of the chart and the crosshair on every synced chart, and a tap reads the value where it lands. Zoom from the period control or the panel's full screen view. Anywhere, a zoom narrower than 1% of the range shown, a click that moved a little, is ignored rather than leaving a range that starts where it ends.

Everything else is the upstream chart, and it installs beside it. The aim is to offer these additions to Perses; this repository goes away once the upstream chart has them.

```yaml
kind: Panel
spec:
  plugin:
    kind: PulzrTimeSeriesChart
    spec:
      visual:
        lineInterpolation: stepAfter
```

## Install

Put the archive (`PulzrTimeSeriesChart-<version>.tar.gz`, from the releases) in a folder listed in the Perses server's `plugin.archive_paths`, or `npm install @pulzr/perses-timeseries-panel` to embed it.

## Development

```bash
npm install
npm test
percli plugin test-schemas
npm run build
percli plugin build
```

### Releasing

Set the new version in `package.json` and commit. Write the release notes
in `notes.md`, then tag with them as the tag's message and push it:

```bash
git tag -a v0.2.0 --cleanup=whitespace -F notes.md && git push origin v0.2.0
```

The tag's message is the GitHub release's notes; with none, the workflow
falls back to GitHub's generated notes, and fails if those are empty too.

The Release workflow tests and builds, publishes the package to npm with provenance, and attaches the Perses plugin archive and the npm tarball to a GitHub release.

## License

Apache 2.0. Derived from Perses; see NOTICE.
