import { ComponentPropsWithoutRef } from "react";

const baseProps = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  viewBox: "0 0 24 24"
};

export const SearchIcon = (props: ComponentPropsWithoutRef<"svg">) => (
  <svg aria-hidden="true" {...baseProps} {...props}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </svg>
);

export const CartIcon = (props: ComponentPropsWithoutRef<"svg">) => (
  <svg aria-hidden="true" {...baseProps} {...props}>
    <circle cx="9" cy="20" r="1" />
    <circle cx="18" cy="20" r="1" />
    <path d="M3 4h2l2.2 10.2a1 1 0 0 0 1 .8h9.8a1 1 0 0 0 1-.8L21 7H7" />
  </svg>
);

export const LocationIcon = (props: ComponentPropsWithoutRef<"svg">) => (
  <svg aria-hidden="true" {...baseProps} {...props}>
    <path d="M12 21s6-4.7 6-10a6 6 0 1 0-12 0c0 5.3 6 10 6 10Z" />
    <circle cx="12" cy="11" r="2.5" />
  </svg>
);

export const StarIcon = (props: ComponentPropsWithoutRef<"svg">) => (
  <svg aria-hidden="true" {...baseProps} {...props}>
    <path d="m12 3 2.8 5.8 6.2.9-4.5 4.4 1 6.2L12 17.4 6.5 20.3l1-6.2L3 9.7l6.2-.9L12 3Z" />
  </svg>
);

export const LeafIcon = (props: ComponentPropsWithoutRef<"svg">) => (
  <svg aria-hidden="true" {...baseProps} {...props}>
    <path d="M5 13c0-5 4-9 11-9 0 7-4 11-9 11-1 0-2-.2-2-.2" />
    <path d="M5 20c0-4.5 3.5-8 8-8" />
  </svg>
);

export const BellIcon = (props: ComponentPropsWithoutRef<"svg">) => (
  <svg aria-hidden="true" {...baseProps} {...props}>
    <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
    <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
    <circle cx="18" cy="6" r="2.5" className="fill-emerald-500 stroke-white" strokeWidth={1.2} />
  </svg>
);

export const SettingsIcon = (props: ComponentPropsWithoutRef<"svg">) => (
  <svg aria-hidden="true" {...baseProps} {...props}>
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);
