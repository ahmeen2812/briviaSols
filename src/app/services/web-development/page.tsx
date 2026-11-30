import {
  getServicePillarMetadata,
  renderServicePillarPage,
} from "@/lib/servicePillarPage";

export const metadata = getServicePillarMetadata("web-development");

export default function WebDevelopmentPillarPage() {
  return renderServicePillarPage("web-development");
}
