"use client";

/* eslint-disable @next/next/no-img-element -- export estatico: next/image no optimiza nada */
import { useRef } from "react";

type Props = {
  id: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  label: string;
  close: string;
};

/**
 * Miniatura de un certificado. Con el cursor o el foco encima se ve en grande;
 * al pulsar se abre centrado, que es como se mira en un telefono.
 */
export function Certificate({ id, src, width, height, alt, label, close }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const image = { src, width, height, loading: "lazy" as const };

  return (
    <span className="cert">
      <button
        type="button"
        className="cert__thumb"
        aria-label={label}
        onClick={() => dialogRef.current?.showModal()}
      >
        <img {...image} alt="" />
      </button>
      <span className="cert__peek" aria-hidden="true">
        <img {...image} alt="" />
      </span>
      <dialog
        ref={dialogRef}
        id={`cert-${id}`}
        className="cert__full"
        aria-label={alt}
        onClick={(event) => {
          // Un clic fuera de la imagen tambien cierra.
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <img {...image} alt={alt} />
        <button type="button" className="btn" onClick={() => dialogRef.current?.close()}>
          {close}
        </button>
      </dialog>
    </span>
  );
}
