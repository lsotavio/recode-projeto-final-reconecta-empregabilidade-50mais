const variants = {
  '50+': 'bg-[#FEF3C7] text-[#92400E]',
  'Outro': 'bg-[#F3F4F6] text-[#374151]',
};

export default function Badge({ group }) {
  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${variants[group] || variants.Outro}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current opacity-60" />
      {group}
    </span>
  );
}


