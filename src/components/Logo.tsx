export default function Logo({ size = 44, withText = true }: { size?: number; withText?: boolean }) {
  return (
    <span className="flex shrink-0 items-center gap-2.5">
      <img
        src="/logo-mark.png"
        alt=""
        width={size}
        height={size}
        className="rounded-xl shadow-[0_4px_16px_rgba(0,180,216,0.25)]"
        style={{ width: size, height: size }}
      />
      {withText && (
        <span className="flex flex-col leading-none max-[380px]:hidden">
          <span className="text-lg font-bold text-navy-900 dark:text-white">সফল</span>
          <span className="font-inter text-[10px] font-semibold tracking-[0.22em] text-aqua-600">SHAFOL</span>
        </span>
      )}
    </span>
  );
}
