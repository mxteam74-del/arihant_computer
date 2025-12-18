import { allservices } from "../lib/sevices";
import ServiceDetailSection from "@/app/component/servicedetailedsection";

export default function ServicePage() {
  return (
    <>
      {allservices.map((service, index) => (
        <ServiceDetailSection
          key={index}
          service={service}
          reverse={index % 2 !== 0}
        />
      ))}
    </>
  );
}

