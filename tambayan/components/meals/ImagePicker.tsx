"use client";

import { useRef } from "react";
import classes from "./ImagePicker.module.css";

export default function ImagePicker({ label, name }: any) {
  const imageInput = useRef<HTMLInputElement>(null);

  function handlePickClick() {
    imageInput.current?.click();
  }
  ("");
  return (
    <div className={classes.picker}>
      <label htmlFor={name}>{label}</label>
      <div className={classes.controls}>
        <input
          type="file"
          id={name}
          accept="image/png, image/jpeg"
          name={name}
          ref={imageInput}
        />
        <button
          className={classes.button}
          type="button"
          onClick={handlePickClick}
        ></button>
      </div>
    </div>
  );
}
