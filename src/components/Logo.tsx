export default function Logo({ size = 44, withText = true }: { size?: number; withText?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <img
        src="/logo.jpg"
        alt="শফল Shafol লোগো"
        width={size}
        height={size}
        className="rounded-xl shadow-[0_4px_16px_rgba(0,180,216,0.35)]"
        style={{ width: size, height: size }}
      />
      {withText && (
        <span className="flex flex-col leading-none">
          <span className="text-lg font-bold text-white">শফল</span>
          <span className="font-inter text-[10px] font-semibold tracking-[0.22em] text-aqua-300">SHAFOL</span>
        </span>
      )}
    </span>
  );
}
