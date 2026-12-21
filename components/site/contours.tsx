import { CONTOUR_VIEWBOX, SIGNATURE_EMERALD, SIGNATURE_GOLD } from "@/lib/contours-data";

/**
 * Fond « carte en relief » de RoO! : des courbes de niveau grises (une image partagée,
 * mise en cache) et deux lignes signature — émeraude et or — le long desquelles une
 * lueur voyage lentement. Les lignes dérivent à peine ; tout s'arrête si l'utilisateur
 * a demandé moins d'animations.
 */
export function Contours({ className = "", signature = true }: { className?: string; signature?: boolean }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <div className="contours-map absolute inset-[-4%] bg-[url('/contours.svg')] bg-cover bg-center" />
      {signature && (
        <svg viewBox={CONTOUR_VIEWBOX} preserveAspectRatio="xMidYMid slice" className="contours-map absolute inset-[-4%] h-[108%] w-[108%]">
          <g fill="none" strokeLinecap="round" strokeWidth="1.5">
            <path d={SIGNATURE_EMERALD} stroke="#6FBFAA" strokeOpacity="0.28" />
            <path d={SIGNATURE_GOLD} stroke="#E3C27A" strokeOpacity="0.24" />
            <path d={SIGNATURE_EMERALD} stroke="#8FD3C1" pathLength={1} className="contour-flow" />
            <path d={SIGNATURE_GOLD} stroke="#E3C27A" pathLength={1} className="contour-flow contour-flow-slow" />
          </g>
        </svg>
      )}
    </div>
  );
}
