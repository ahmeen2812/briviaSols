import {
  getServicePillarMetadata,
  renderServicePillarPage,
} from "@/lib/servicePillarPage";

export const metadata = getServicePillarMetadata("cloud-technology");

export default function CloudTechnologyPillarPage() {
  return renderServicePillarPage("cloud-technology");
}
