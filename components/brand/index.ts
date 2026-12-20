/**
 * Little Steps - Brand kit barrel
 * --------------------------------------------------------------------------
 * One import surface for the entire visual identity. Everything here reads its
 * colours, shapes and motion from the centralized tokens in `lib/theme.ts` and
 * the matching CSS variables in `app/globals.css`.
 *
 *   import { LittleStepsLogo, FootstepsIcon, BrandButton } from "@/components/brand";
 */

export { FootstepsIcon, FootstepsPattern, FootprintShapes } from "@/components/brand/footsteps";
export type { FootstepsVariant } from "@/components/brand/footsteps";

export { LittleStepsLogo, LittleStepsMark } from "@/components/brand/logo";
export type { LogoVariant, LogoTone } from "@/components/brand/logo";

export { OrganicShape, OrganicImageMask, OrganicDivider } from "@/components/brand/organic";
export type { OrganicShapeName, DividerVariant } from "@/components/brand/organic";

export { BrandedLoader, BootLoader, RouteLoader } from "@/components/brand/loader";

export { BrandButton } from "@/components/brand/buttons";
export type { BrandButtonProps, ButtonVariant, ButtonSize } from "@/components/brand/buttons";

export { BrandSectionHeading } from "@/components/brand/section-heading";
export { BrandCard } from "@/components/brand/card";
export type { CardTone } from "@/components/brand/card";

export { BrandFooter } from "@/components/brand/footer";
