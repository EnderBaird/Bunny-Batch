import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

function RestaurantDelivery() {
  return (
    <Link to="/demand" className="flex items-stretch gap-4 p-2">
      <div className="grid flex-1 grid-cols-[1fr_1.5fr] items-center gap-y-3">
        <DeliveryItem label="Restaurant" value="The Grill House" />
        <DeliveryItem label="Delivery Date" value="Fri, Jan 31, 2025" />
        <DeliveryItem label="Quantity" value="12 rabbits" />
      </div>

      <div className="flex items-center">
        <ChevronRight />
      </div>
    </Link>
  );
}

type DeliveryItemProps = {
  label: string;
  value: ReactNode;
};

function DeliveryItem({ label, value }: DeliveryItemProps) {
  return (
    <>
      <span>{label}</span>
      <span className="font-bold">{value}</span>
    </>
  );
}

export default RestaurantDelivery;
