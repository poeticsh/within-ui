import { BenchmarkGrid, ComparisonMatrix } from '@poetic/ui/blocks'

export default function CompareAndBenchmarksDemo() {
  return (
    <div className="w-full overflow-hidden rounded-[16px] border border-border bg-canvas">
      <ComparisonMatrix
        kicker="Compare"
        title="The browsers people weigh on a Mac, point by point."
        methodLink={{ label: 'Method', href: '#measured' }}
        columns={[
          { id: 'poetic', label: 'Poetic', badge: 'Native', highlight: true },
          { id: 'safari', label: 'Safari' },
          { id: 'chrome', label: 'Chrome' },
          { id: 'arc', label: 'Arc', badge: 'Legacy' },
        ]}
        groups={[
          {
            id: 'foundation',
            label: 'Foundation',
            rows: [
              {
                id: 'engine',
                label: 'Engine',
                cells: {
                  poetic: { text: 'WebKit', tone: 'accent' },
                  safari: { text: 'WebKit' },
                  chrome: { text: 'Chromium' },
                  arc: { text: 'Chromium' },
                },
              },
              {
                id: 'size',
                label: 'Size on disk',
                cells: {
                  poetic: { text: '14.9 MB', tone: 'accent' },
                  safari: { text: '36.1 MB' },
                  chrome: { text: '757 MB' },
                  arc: { text: '897 MB' },
                },
              },
            ],
          },
          {
            id: 'workspace',
            label: 'Workspace',
            rows: [
              {
                id: 'split',
                label: 'Built-in Split View',
                cells: { poetic: 'yes', safari: 'no', chrome: 'no', arc: 'yes' },
              },
              {
                id: 'sleep',
                label: 'Automatic sleeping tabs',
                cells: { poetic: 'yes', safari: 'partial', chrome: 'partial', arc: 'yes' },
              },
              {
                id: 'oss',
                label: 'Open source (MIT)',
                cells: { poetic: 'yes', safari: 'no', chrome: 'partial', arc: 'no' },
              },
            ],
          },
        ]}
      />

      <BenchmarkGrid
        id="measured"
        kicker="Measured"
        title="Weighed on the same Mac. Shorter is lighter."
        methodology="M3 Pro · fresh profile, no site open · memory 30 s after launch · median of three runs"
        backdrop="meadow"
        imageSrc="/paintings/poppy-meadow.jpg"
        series={[
          {
            id: 'memory',
            title: 'Memory at rest',
            unit: 'MB',
            entries: [
              { label: 'Poetic', value: 42, highlight: true },
              { label: 'Helium', value: 276 },
              { label: 'Chrome', value: 356 },
              { label: 'Zen', value: 590 },
            ],
          },
          {
            id: 'processes',
            title: 'Processes at rest',
            entries: [
              { label: 'Poetic', value: 1, highlight: true },
              { label: 'Helium', value: 9 },
              { label: 'Zen', value: 11 },
              { label: 'Chrome', value: 21 },
            ],
          },
          {
            id: 'disk',
            title: 'App on disk',
            unit: 'MB',
            entries: [
              { label: 'Poetic', value: 14.9, highlight: true },
              { label: 'Safari', value: 36.1 },
              { label: 'Chrome', value: 757 },
              { label: 'Arc', value: 897 },
            ],
          },
        ]}
      />
    </div>
  )
}
