import {
  getServicePillarMetadata,
  renderServicePillarPage,
} from "@/lib/servicePillarPage";

export const metadata = getServicePillarMetadata("office-addins");

export default function OfficeAddinsPillarPage() {
  return renderServicePillarPage("office-addins");
}
