"use client";

import Image from "next/image";
import QRCode from "qrcode";
import { useEffect, useState } from "react";

interface TicketQRProps {
  data: string;
}

export function TicketQR({ data }: TicketQRProps) {
  const [qr, setQr] = useState<string | null>(null);

  useEffect(() => {
    if (data) {
      QRCode.toDataURL(data, { 
        margin: 2, 
        width: 260, 
        color: { dark: "#1e1b18", light: "#ffffff" } 
      }).then(setQr);
    }
  }, [data]);

  if (!qr) return <div className="w-48 h-48 animate-pulse bg-surface-variant rounded-lg"></div>;

  return (
    <Image 
      className="w-full h-full object-contain" 
      src={qr} 
      width={192} 
      height={192} 
      unoptimized 
      alt="Ticket QR Code" 
    />
  );
}
