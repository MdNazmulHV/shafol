export default function Logo({ size = 44, withText = true }: { size?: number; withText?: boolean }) {
  return (
    <span className="flex shrink-0 select-none items-center gap-3">
      <img
        src="/logo-mark.png"
        alt=""
        width={size}
        height={size}
        className="dark:hidden"
        style={{ width: size, height: size }}
      />
      <img
        src="/logo-mark-dark.png"
        alt=""
        width={size}
        height={size}
        className="hidden dark:block"
        style={{ width: size, height: size }}
      />
      {withText && (
        <span className="flex flex-col leading-none max-[380px]:hidden">
          <span className="text-lg font-semibold text-navy-900 dark:text-white">সফল</span>
          <span className="font-inter text-[10px] font-semibold tracking-[0.22em] text-aqua-600">SHAFOL</span>
        </span>
      )}
    </span>
  );
}
