const StatCard = ({ title, value, icon: Icon, trend, color }) => (
  <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <h3 className="text-2xl font-bold mt-1 text-gray-800">{value?.toLocaleString('en-US')}</h3>
      </div>
      <div className={`p-3 rounded-lg ${color}`}>
        {Icon ? <Icon size={24} className="text-white" /> : null}
      </div>
    </div>
    <div className="mt-4 flex items-center text-sm">
      <span className="text-green-500 font-semibold">{trend}</span>
      <span className="ml-2 text-gray-400">vs last month</span>
    </div>
  </div>
);
export default StatCard;