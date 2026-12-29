import { useEffect, useRef } from "react";
import { mountFeatures } from "./featuresEngine";
import "./features.css";

export default function FeaturesPage() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => mountFeatures(ref.current!), []);
  return <div ref={ref} className="fx" />;
}
