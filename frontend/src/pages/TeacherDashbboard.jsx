import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Course Content', score: 4.2 },
  { name: 'Delivery', score: 3.8 },
  { name: 'Punctuality', score: 4.5 },
];

const TeacherDashboard = () => {
  return (
    <div className="p-8">
      <header className="mb-8">
        <h1 className="text-2xl font-bold">Teacher Dashboard</h1>
        <p className="text-slate-500">Average Class Rating: 4.2/5</p>
      </header>
      
      <div className="h-64 w-full bg-white p-4 rounded-xl shadow">
        <h3 className="mb-4 font-semibold">Performance Analytics</h3>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <XAxis dataKey="name" />
            <YAxis domain={[0, 5]} />
            <Tooltip />
            <Bar dataKey="score" fill="#10b981" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};