import { Suspense } from "react";
import ConfiguratorApp from "@/components/configurator/ConfiguratorApp";

export default function ConfiguratorPage() {
  return (
    <Suspense fallback={null}>
      <ConfiguratorApp />
    </Suspense>
  );
}
