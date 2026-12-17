import { Phone, Calendar, MapPin } from "lucide-react";
import { SPA_INFO } from "@/data/spa";

export function MobileActionBar() {
  return (
    <div
      aria-label="Actions rapides"
      className="fixed right-0 bottom-0 left-0 z-40 border-t border-[#E5D9CA] bg-[#FFFDF9]/95 px-3 py-2.5 backdrop-blur-md md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
        <a
          href={SPA_INFO.phoneHref}
          className="inline-flex flex-col items-center justify-center gap-1 rounded-xl border border-[#E5D9CA] bg-[#FAF6F0] py-2 text-[11px] font-medium text-[#231C18] active:bg-[#F0E8DD]"
        >
          <Phone className="h-4 w-4 text-[#9E513A]" aria-hidden="true" />
          Appeler
        </a>
        <a
          href={SPA_INFO.planityUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex flex-col items-center justify-center gap-1 rounded-xl bg-[#9E513A] py-2 text-[11px] font-medium text-[#FFFDF9] active:bg-[#823F2B]"
        >
          <Calendar className="h-4 w-4" aria-hidden="true" />
          Planity
        </a>
        <a
          href={SPA_INFO.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex flex-col items-center justify-center gap-1 rounded-xl border border-[#E5D9CA] bg-[#FAF6F0] py-2 text-[11px] font-medium text-[#231C18] active:bg-[#F0E8DD]"
        >
          <MapPin className="h-4 w-4 text-[#9E513A]" aria-hidden="true" />
          Itinéraire
        </a>
      </div>
    </div>
  );
}
