export type NavLinkIcon = "diamond-earth" | "diamond-lab" | "setting";

export interface NavChild {
  label: string;
  href: string;
  description?: string;
  icon?: NavLinkIcon;
  /** Card photo, shown in the desktop dropdown of a `NavItem` with `children`. */
  image?: string;
  /** Finer-grained sub-links shown in a flyout when this link is hovered/focused (desktop) or as a nested accordion level (mobile). */
  children?: NavChild[];
}

export type DiamondShape =
  | "round"
  | "princess"
  | "cushion"
  | "emerald"
  | "oval"
  | "radiant"
  | "asscher"
  | "marquise"
  | "heart"
  | "pear";

export interface NavShapeLink {
  label: string;
  href: string;
  shape: DiamondShape;
}

export interface MegaMenuColumn {
  heading: string;
  links: NavChild[];
}

export interface MegaMenuPromo {
  image: string;
  alt: string;
  href?: string;
}

export interface MegaMenu {
  shapesHeading?: string;
  shapes?: NavShapeLink[];
  columns: MegaMenuColumn[];
  promo?: MegaMenuPromo;
}

export interface NavItem {
  label: string;
  href: string;
  /** Opens a photo-card dropdown; the label is then a button that opens it, not a link. */
  children?: NavChild[];
  megaMenu?: MegaMenu;
  /** Local date-time the label's seasonal highlight ends (see `NavLabel`); omit for a plain label. */
  highlightUntil?: string;
}
