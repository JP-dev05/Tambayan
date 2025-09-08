"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

import adoboImg from "@/assets/adobo.jpg";
import picadilloImg from "@/assets/picadillo.jpg";
import haloImg from "@/assets/halo.jpg";
import pancitImg from "@/assets/pancit.jpg";
import bistekImg from "@/assets/bistek.jpg";
import lumpiaImg from "@/assets/lumpia.jpg";
import sisigImg from "@/assets/sisig.jpg";
import classes from "./ImagesSlideShow.module.css";

const images = [
  { image: adoboImg, alt: "A delicious, adobo" },
  { image: picadilloImg, alt: "A delicious, picadillo" },
  { image: haloImg, alt: "A delicious Halo-Halo" },
  { image: pancitImg, alt: "Pancit" },
  { image: bistekImg, alt: "A delicious bistek" },
  { image: lumpiaImg, alt: "A delicious lumpia" },
  { image: sisigImg, alt: "A delicious Sisig" },
];

export default function ImageSlideShow() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) =>
        prevIndex < images.length - 1 ? prevIndex + 1 : 0
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className={classes.slideshow}>
      {images.map((image, index) => (
        <Image
          key={index}
          src={image.image}
          className={index === currentImageIndex ? classes.active : ""}
          alt={image.alt}
        />
      ))}
    </div>
  );
}
