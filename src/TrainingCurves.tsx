import {
  LineChart, Line, XAxis, YAxis,
  CartesianGrid, Tooltip, Legend,
  ResponsiveContainer, ReferenceLine
} from 'recharts';
import { useText, parseCsv } from './data';

export default function TrainingCurves() {
  const history = useText('history');

  if (history.status === 'loading')
    return <p>Loading training history…</p>;

  if (history.status === 'error')
    return <p>Training history unavailable: {history.error}</p>;

  const data = parseCsv(history.data!).map(r => ({
    epoch: Number(r.epoch),
    loss: Number(r.train_loss),
    mIoU: Number(r.val_miou) * 100,
    accuracy: Number(r.pixel_accuracy) * 100,
    barren: Number(r.barren_iou) * 100,
    forest: Number(r.forest_iou) * 100
  }));

  const charts = [
    {
      title: 'Training loss',
      lines: [{ key: 'loss', name: 'Training loss', color: '#B77E55' }],
      percent: false
    },
    {
      title: 'Validation performance',
      lines: [
        { key: 'mIoU', name: 'Validation mIoU', color: '#A8BE9F' },
        { key: 'accuracy', name: 'Pixel accuracy', color: '#D8C39A' }
      ],
      percent: true
    },
    {
      title: 'Barren and forest IoU',
      lines: [
        { key: 'barren', name: 'Barren IoU', color: '#B77E55' },
        { key: 'forest', name: 'Forest IoU', color: '#A8BE9F' }
      ],
      percent: true
    }
  ];

  return <div style={{ marginTop: '2rem' }}>
    <h2>Training history</h2>
    <p className="mut">
      Actual recorded training metrics · Best checkpoint: epoch 21
    </p>

    {charts.map(chart => (
      <div key={chart.title} style={{
        margin: '1.5rem 0',
        padding: '1rem',
        background: '#20382F33',
        border: '1px solid #A8BE9F26',
        borderRadius: '4px'
      }}>
        <h3>{chart.title}</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid stroke="#A8BE9F22" strokeDasharray="3 3"/>
            <XAxis dataKey="epoch" stroke="#A8BE9F"/>
            <YAxis stroke="#A8BE9F"
              unit={chart.percent ? '%' : ''}
              domain={chart.percent ? [0, 100] : [0, 'auto']}/>
            <Tooltip
              contentStyle={{
                background: '#20382F',
                border: '1px solid #A8BE9F55'
              }}
              labelStyle={{ color: '#EAE5D2' }}
              formatter={(value) => Number(value).toFixed(3)}
            />
            <Legend/>
            <ReferenceLine x={21} stroke="#EAE5D2"
              strokeDasharray="5 5" label="Best epoch"/>
            {chart.lines.map(line => (
              <Line key={line.key}
                type="monotone"
                dataKey={line.key}
                name={line.name}
                stroke={line.color}
                strokeWidth={2}
                dot={false}/>
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
    ))}
  </div>;
}
