// The chevron rule from the logo's eye band: a mark that opens a section, not a label.
export function Mark({ light, className = "" }: { light?: boolean; className?: string }) {
  return <span aria-hidden className={`chevron-rule mb-5 block w-14 ${light ? "opacity-90" : ""} ${className}`} />;
}
