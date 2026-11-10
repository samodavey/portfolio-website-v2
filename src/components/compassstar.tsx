type Props = { size?: number; color?: string };

export default function CompassStar({ size = 24, color = "currentColor" }: Props) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      <path
        d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"
        fill={color}
      />
    </svg>
  );
}