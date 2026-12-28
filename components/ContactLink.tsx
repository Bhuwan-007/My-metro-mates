"use client";

import { useEffect, useState } from "react";

export default function ContactLink({
  method,
  value,
  className,
  children,
}: {
  method: string;
  value: string;
  className?: string;
  children: React.ReactNode;
}) {

  let finalLink = "#";

  if (method === "whatsapp") {
  // wa.me needs the country code, but the form only asks for the 10-digit number
  const digits = value.replace(/\D/g, "").replace(/^0+/, "");
  finalLink = `https://wa.me/${digits.length === 10 ? "91" + digits : digits}`;
    } else {
    const clean = value
        .replace("@", "")
        .replace(/https?:\/\/(www\.)?instagram\.com\//, "")
        .replace(/\/$/, "")
        .trim();

    finalLink = `https://www.instagram.com/${clean}/`;
    }


  return (
    <a
      href={finalLink}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {children}
    </a>
  );
}
