import Image from "next/image";

export interface CandlelightPhoto {
  src: string;
  width: number;
  height: number;
  alt: string;
}

interface CandlelightDinnersProps {
  items: CandlelightPhoto[];
  onOpen: (index: number, trigger: HTMLElement) => void;
}

export default function CandlelightDinners({ items, onOpen }: CandlelightDinnersProps) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 items-start">
      {items.map((it, idx) => (
        <button
          key={`${it.src}-${idx}`}
          type="button"
          onClick={(e) => onOpen(idx, e.currentTarget)}
          className="group block w-full overflow-hidden bg-ink/10 text-left"
          aria-label={`Open photo: ${it.alt}`}
        >
          <Image
            src={it.src}
            alt={it.alt}
            width={it.width}
            height={it.height}
            quality={85}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="img-drift h-auto w-full"
          />
        </button>
      ))}
    </div>
  );
}
