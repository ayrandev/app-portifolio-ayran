export default function BrowserFrame({ src, domain, alt, className = "", imgClassName = "" }) {
  return (
    <div className={`overflow-hidden rounded-xl border border-line bg-surface ${className}`}>
      <div className="flex items-center gap-1.5 px-3 h-7 bg-black/70">
        <span className="w-2 h-2 rounded-full bg-red-400/80" />
        <span className="w-2 h-2 rounded-full bg-yellow-400/80" />
        <span className="w-2 h-2 rounded-full bg-green-400/80" />
        <span className="ml-2 text-[10px] font-mono text-white/70 truncate">{domain}</span>
      </div>
      <img src={src} alt={alt} className={`block w-full object-cover ${imgClassName}`} />
    </div>
  );
}
