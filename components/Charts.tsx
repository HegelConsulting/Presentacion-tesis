import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';

const latencyData = [
  { depth: 'Depth 0', latency: 36.60, normalization: 2.28 },
  { depth: 'Depth 1', latency: 47.09, normalization: 2.52 },
  { depth: 'Depth 2', latency: 73.03, normalization: 2.79 },
  { depth: 'Depth 3', latency: 78.37, normalization: 2.90 },
];

const anchorData = [
  { type: 'Without Anchor', latency: 53.30 },
  { type: 'With Anchor', latency: 77.79 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-3 border border-slate-200 shadow-xl rounded text-xs font-mono">
        <p className="font-bold text-slate-700 mb-1">{label}</p>
        {payload.map((entry: any, index: number) => (
          <p key={index} style={{ color: entry.color }}>
            {entry.name}: {entry.value} ms
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export const LatencyChart: React.FC = () => {
  return (
    <div className="w-full h-full flex flex-col">
      <div className="flex justify-between items-center mb-2">
        <h3 className="text-sm font-bold text-slate-600 uppercase tracking-wider">Latency vs Delegation Depth</h3>
        <span className="text-[10px] text-slate-400 bg-slate-100 px-2 py-1 rounded">N=1,200</span>
      </div>
      
      <div className="flex-grow">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={latencyData} margin={{ top: 10, right: 10, bottom: 10, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="depth" tick={{fontSize: 11, fill: '#64748b'}} stroke="#cbd5e1" tickLine={false} axisLine={false} dy={10} />
            {/* Left Y Axis for Total Latency (0-100ms) */}
            <YAxis yAxisId="left" tick={{fontSize: 11, fill: '#64748b'}} stroke="#cbd5e1" tickLine={false} axisLine={false} label={{ value: 'Total Latency (ms)', angle: -90, position: 'insideLeft', fontSize: 10, fill: '#94a3b8' }} />
            {/* Right Y Axis for Normalization Cost (Zoomed in 0-5ms) */}
            <YAxis yAxisId="right" orientation="right" domain={[0, 5]} tick={{fontSize: 11, fill: '#10b981'}} stroke="transparent" tickLine={false} axisLine={false} />
            
            <Tooltip content={<CustomTooltip />} />
            <Legend iconType="circle" wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
            
            <Line yAxisId="left" type="monotone" dataKey="latency" name="Total E2E Latency (Left Axis)" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4, fill: '#3b82f6', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 6 }} />
            <Line yAxisId="right" type="monotone" dataKey="normalization" name="Normalization Cost (Right Axis)" stroke="#10b981" strokeWidth={3} dot={{ r: 4, fill: '#10b981', strokeWidth: 2, stroke: '#fff' }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-2 p-2 bg-slate-50 border border-slate-100 rounded text-[10px] text-slate-500 leading-tight">
        <strong>Analysis:</strong> The <span className="text-blue-600 font-bold">Blue Line</span> shows that verification cost grows linearly with depth (~14ms per hop) as expected. The <span className="text-green-600 font-bold">Green Line</span> (plotted on the right axis to show detail) confirms that CVC Normalization overhead remains effectively constant (~2.5ms) and negligible, regardless of chain complexity.
      </div>
    </div>
  );
};

export const AnchorChart: React.FC = () => {
  return (
    <div className="w-full h-full flex flex-col">
      <div className="flex justify-between items-center mb-2">
        <h3 className="text-sm font-bold text-slate-600 uppercase tracking-wider">Blockchain Impact</h3>
        <span className="text-[10px] text-slate-400 bg-slate-100 px-2 py-1 rounded">Avg Latency</span>
      </div>
      
      <div className="flex-grow">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={anchorData} margin={{ top: 10, right: 30, bottom: 10, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
            <XAxis dataKey="type" tick={{fontSize: 11, fill: '#64748b'}} stroke="#cbd5e1" tickLine={false} axisLine={false} dy={10} />
            <YAxis tick={{fontSize: 11, fill: '#64748b'}} stroke="#cbd5e1" tickLine={false} axisLine={false} label={{ value: 'ms', angle: -90, position: 'insideLeft', fontSize: 10, fill: '#94a3b8' }} />
            <Tooltip content={<CustomTooltip />} cursor={{fill: '#f8fafc'}} />
            <Bar dataKey="latency" fill="#8b5cf6" name="Latency (ms)" radius={[6, 6, 0, 0]} barSize={60} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-2 p-2 bg-slate-50 border border-slate-100 rounded text-[10px] text-slate-500 leading-tight">
        <strong>Analysis:</strong> Enabling blockchain anchoring introduces a predictable latency penalty (~24.5ms increase) due to ledger lookups. While slower, it provides <strong>immutable audit trails</strong>. The architecture allows this to be toggled per-policy, letting systems trade speed for integrity based on risk profile.
      </div>
    </div>
  );
};