import {
  getServicePillarMetadata,
  renderServicePillarPage,
} from "@/lib/servicePillarPage";

export const metadata = getServicePillarMetadata("google-ads");

export default function GoogleAdsPillarPage() {
  return renderServicePillarPage("google-ads");
}
