import {
  getServicePillarMetadata,
  renderServicePillarPage,
} from "@/lib/servicePillarPage";

export const metadata = getServicePillarMetadata("google-addons");

export default function GoogleAddonsPillarPage() {
  return renderServicePillarPage("google-addons");
}
