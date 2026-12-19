export default function Logo({ size = 44 }: { size?: number }) {
  return (
    <span className="flex shrink-0 select-none items-center gap-3">
      <img
        src="/logo-mark.png"
        alt="সফল Shafol logo"
        width={size}
        height={size}
        className=""
        style={{ width: size, height: size }}
      />
      <img
        src="/logo-mark-dark.png"
        alt="সফল Shafol logo"
        width={size}
        height={size}
        className="hidden"
        style={{ width: size, height: size }}
      />
      <span className="flex flex-col leading-none max-[380px]:hidden">
        <span className="font-inter text-lg font-semibold tracking-tight text-navy-900">Shafol</span>
        <span className="mt-0.5 text-[11px] font-medium text-[#475D65]">সফল</span>
      </span>
    </span>
  );
}
