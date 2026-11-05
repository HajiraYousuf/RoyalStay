const StatCard = ({ title, value, change, icon: Icon, subtext }) => {
  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm transition-all hover:shadow-md">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold uppercase tracking-wider text-stone-500">
          {title}
        </span>
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#12372f]/10 text-[#12372f]">
          <Icon size={22} />
        </div>
      </div>

      <div className="mt-4 flex items-baseline justify-between">
        <h3 className="font-serif text-3xl font-bold text-[#173d35]">
          {value}
        </h3>
        {change && (
          <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
            {change}
          </span>
        )}
      </div>

      {subtext && (
        <p className="mt-2 text-xs text-stone-500">{subtext}</p>
      )}
    </div>
  );
};

export default StatCard;