"use client";

import Image from "next/image";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";
import { refreshLandingScroll } from "@/lib/animations/gsap";

export function LandingPreview() {
  return (
    <div data-landing-preview>
      <ContainerScroll
        titleComponent={
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold text-stone-900 md:text-5xl">
            Visualiza la física y la{" "}
            <span className="bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
              matemática
            </span>{" "}
            en tiempo real
          </h2>
        }
      >
        <Image
          src="/simulator-preview.png"
          alt="Vista previa del simulador RLC con gráficas de corriente, impedancia y diagrama fasorial"
          width={1778}
          height={884}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1200px"
          className="mx-auto h-full w-full rounded-xl object-cover object-left-top"
          priority
          draggable={false}
          onLoadingComplete={() => refreshLandingScroll()}
        />
      </ContainerScroll>
    </div>
  );
}
