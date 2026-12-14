export default function Logo({ size = 44 }: { size?: number }) {
  return (
    <span className="flex shrink-0 select-none items-center gap-3">
      <img
        src="/logo-mark.png"
        alt="সফল Shafol logo"
        width={size}
        height={size}
        className="dark:hidden"
        style={{ width: size, height: size }}
      />
      <img
        src="/logo-mark-dark.png"
        alt="সফল Shafol logo"
        width={size}
        height={size}
        className="hidden dark:block"
        style={{ width: size, height: size }}
      />
      <span className="flex flex-col leading-none max-[380px]:hidden">
        <span className="font-inter text-lg font-semibold tracking-tight text-navy-900 dark:text-white">Shafol</span>
        <span className="mt-0.5 text-[11px] font-medium text-[#475D65] dark:text-slate-400">সফল</span>
      </span>
    </span>
  );
}
