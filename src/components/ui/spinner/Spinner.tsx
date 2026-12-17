import type React from "react";

export interface SpinnerProps {
  label?: string;
  ref?: React.Ref<HTMLProgressElement>;
}

const Spinner: React.FC<SpinnerProps> = ({ label = "加载中", ref }) => {
  return (
    <progress
      ref={ref}
      aria-label={label}
      className="loading-spinner shrink-0"
    />
  );
};

export default Spinner;
