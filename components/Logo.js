export default function Logo({
  className = "h-9 w-9",
  title = "FlowLaunch",
  variant = "light",
}) {
  const colors =
    variant === "dark"
      ? { flow: "#14B8A6", chevron: "#FFFFFF", tip: "#EA580C" }
      : { flow: "#0F766E", chevron: "#0B1220", tip: "#EA580C" };

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      role="img"
      aria-label={title}
    >
      <title>{title}</title>
      <path
        d="M14 56V34c0-2.2 1-4.3 2.7-5.7L28 18.5c2.1-1.8 5.2-1.8 7.3 0L47.3 28.3c1.7 1.4 2.7 3.5 2.7 5.7V56h-8.5V35.8L32 25.2 22.5 35.8V56H14z"
        fill={colors.flow}
      />
      <path
        d="M18 30l14-12 14 12-5.5 0L32 22.5 23.5 30H18z"
        fill={colors.chevron}
      />
      <path d="M32 6l7.5 10.5H24.5L32 6z" fill={colors.tip} />
    </svg>
  );
}
