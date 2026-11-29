import { useEffect, useState } from "react";
import type { P5CanvasInstance } from "react-p5-wrapper";

export function sketchCircularWaves(p5: P5CanvasInstance) {
  const width = 600;
  const height = 600;
  const sizeOfRings = 40;
  const numberOfRIngs = 4;
  const ringStrokeWeight = 7;
  const amplitude = 2;
  const STEP_SIZE = 15;
  const radiusOffset = 40;
  //const isLowPerf = window.matchMedia("(pointer: coarse)").matches || window.innerWidth < 1080;

  p5.setup = () => {
    p5.createCanvas(width, height);
    p5.frameRate(30);
    p5.angleMode(p5.DEGREES);
  };

  function sin(y: number, freq: number, amp: number, speed: number): number {
    return p5.sin(y * freq + p5.millis() * speed * 0.003) * amp;
  }

  p5.draw = () => {
    p5.background(0, 0, 0, 0);
    p5.clear();
    p5.colorMode(p5.HSB);
    p5.strokeWeight(ringStrokeWeight);
    p5.noFill();

    /*const offsets = [];

    if (isLowPerf) {
      for (
        let theta = -STEP_SIZE;
        theta <= 360 + STEP_SIZE;
        theta += STEP_SIZE
      ) {
        const offset =
          sin(theta + sizeOfRings / 10, 5, amplitude, 50) +
          sin(-theta + sizeOfRings / 10, 9, amplitude * 0.7, 70) +
          sin(theta + sizeOfRings / 10, 13, amplitude * 0.5, 90);
        offsets.push(offset);
      }
    }*/

    for (let r = 1; r <= numberOfRIngs; r++) {
      p5.stroke(5 + r * 4, 90, 60);
      p5.beginShape();
      let offset = 0;
      //let lowPerfIndex = 0;
      for (
        let theta = -STEP_SIZE;
        theta <= 360 + STEP_SIZE;
        theta += STEP_SIZE
      ) {
        /*if (isLowPerf) {
          offset = offsets[lowPerfIndex++];
          p5.curveVertex(
            width / 2 +
              p5.cos(theta) * (r * sizeOfRings + offset * r + radiusOffset),
            height / 2 +
              p5.sin(theta) * (r * sizeOfRings + offset * r + radiusOffset),
          );
        } else*/ {
          offset =
            sin(theta + (r * sizeOfRings) / 10, 5, amplitude * r, 50) +
            sin(-theta + (r * sizeOfRings) / 10, 9, amplitude * r * 0.7, 70) +
            sin(theta + (r * sizeOfRings) / 10, 13, amplitude * r * 0.5, 90);
          p5.curveVertex(
            width / 2 +
              p5.cos(theta) * (r * sizeOfRings + offset + radiusOffset),
            height / 2 +
              p5.sin(theta) * (r * sizeOfRings + offset + radiusOffset),
          );
        }
      }
      p5.endShape();
    }
  };
}

export const useMousePosition = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const updateMousePosition = (ev: MouseEvent) => {
      setMousePosition({ x: ev.clientX, y: ev.clientY });
    };

    window.addEventListener("mousemove", updateMousePosition);

    return () => {
      window.removeEventListener("mousemove", updateMousePosition);
    };
  }, []);

  return mousePosition;
};

export function linearStretch(
  x: number,
  bot: number,
  top: number,
  newBot: number,
  newTop: number,
  clamp = false,
) {
  let newX = newBot + ((x - bot) / (top - bot)) * (newTop - newBot);
  if (clamp) newX = Math.max(Math.min(newX, newTop), newBot);

  return newX;
}
