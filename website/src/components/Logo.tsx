export default function Logo({ size = 32 }: { size?: number }) {
  return <img src="/images/app-icon.png" width={size} height={size} alt="Vaku logo" />;
}
