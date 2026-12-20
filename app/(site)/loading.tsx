import { RouteLoader } from "@/components/brand/loader";

/**
 * Route-level loading UI for the public site. Uses the same branded footsteps
 * animation as the first-load experience so navigation feels continuous.
 */
export default function SiteLoading() {
  return <RouteLoader />;
}
