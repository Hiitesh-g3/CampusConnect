const StatCard = ({ title, value, icon: Icon, trend, trendLabel }) => (
  <div className="bg-zinc-800/50 rounded-xl border border-zinc-700/50 p-5 backdrop-blur-sm transition-all hover:border-emerald-500/30">
    <div className="flex justify-between items-start">
      <div>
        <p className="text-zinc-400 text-sm">{title}</p>
        <h3 className="text-2xl font-bold mt-1 text-zinc-100">{value}</h3>
      </div>
      <div className="bg-emerald-500/10 p-2 rounded-lg">
        <Icon className="text-emerald-400" size={20} />
      </div>
    </div>
    <div className="flex items-center mt-4 text-[11px]">
      <span className="text-emerald-400 font-semibold">{trend}</span>
      <span className="text-zinc-500 ml-1">{trendLabel}</span>
    </div>
  </div>
);

export default StatCard;