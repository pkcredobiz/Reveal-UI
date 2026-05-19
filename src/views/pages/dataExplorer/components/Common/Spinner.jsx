import Icon from "./Icon";

export default function Spinner({ size = 14 }) {
  return (
    <span className="spin-icon">
      <Icon name="loader" size={size} />
    </span>
  );
}
