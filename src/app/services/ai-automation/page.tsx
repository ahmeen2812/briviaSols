import {
  getServicePillarMetadata,
  renderServicePillarPage,
} from "@/lib/servicePillarPage";

export const metadata = getServicePillarMetadata("ai-automation");

export default function AiAutomationPillarPage() {
  return renderServicePillarPage("ai-automation");
}
