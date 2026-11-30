import {
  getServicePillarMetadata,
  renderServicePillarPage,
} from "@/lib/servicePillarPage";

export const metadata = getServicePillarMetadata("meta-ads");

export default function MetaAdsPillarPage() {
  return renderServicePillarPage("meta-ads");
}
