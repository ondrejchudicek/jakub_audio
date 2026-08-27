import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type UIEvent,
} from "react";
import { ReactP5Wrapper, type P5CanvasInstance } from "react-p5-wrapper";
import "./App.css";

interface ViewProps {
  setScrollPosition: (y: number) => void;
  setScrollPositionBot: (y: number) => void;
  children?: ReactNode;
}

interface ColumnProps {
  children?: ReactNode;
}

interface HeaderProps {
  scroll: number;
  children?: ReactNode;
}

interface ImageProps {
  tw?: string;
}

interface VideoProps {
  link: string;
  tw?: string;
}

interface FooterProps {
  scrollPositionBot: number;
  children?: ReactNode;
}

interface FooterTextProps {
  children?: ReactNode;
}

interface IntroProps {
  scroll: number;
  children?: ReactNode;
}

function View({
  setScrollPosition,
  setScrollPositionBot,
  children,
}: ViewProps) {
  const [height, setHeight] = useState(0);
  const ref = useRef(null);

  /*useEffect(() => {
    setHeight(ref.current.clientHeight);
  });*/

  function handleScroll(event: UIEvent<HTMLDivElement>) {
    setScrollPosition(event.currentTarget.scrollTop / window.innerHeight);
    setScrollPositionBot(
      event.currentTarget.scrollTop / window.innerHeight -
        height / window.innerHeight +
        1,
    );
  }

  return (
    <div
      className="overflow-y-scroll overflow-x-hidden scrollbar-none w-full h-screen flex flex-col items-center bg-(--dark) "
      onScroll={handleScroll}
    >
      {children}
    </div>
  );
}

function Column({ children }: ColumnProps) {
  return (
    <div className="max-w-250 w-full h-fit flex flex-col gap-y-4 z-20">
      {children}
    </div>
  );
}

function Header({ scroll, children }: HeaderProps) {
  const opacity = Math.max(0, 1 - scroll);

  return (
    <div
      className="bg-(--mid) w-full h-screen fixed pointer-events-none top-0 flex justify-center items-center z-10"
      style={{ opacity }}
    >
      {children}
    </div>
  );
}

function Image({ tw = "" }: ImageProps) {
  const cn: string = `bg-(--secondary) max-w-150 w-full aspect-3/2 ${tw}`;
  return <div className={cn}></div>;
}

function Video({ link, tw = "" }: VideoProps) {
  const cn: string = `max-w-150 w-full aspect-16/9 ${tw}`;
  const l: string = `https://www.youtube.com/embed/${link}`;

  return <iframe className={cn} src={l}></iframe>;
}

function FooterText({ children }: FooterTextProps) {
  return <div className="text-(--highlight) text-4xl h-fit">{children}</div>;
}

function Footer({ scrollPositionBot, children }: FooterProps) {
  const opacity = scrollPositionBot;

  console.log(scrollPositionBot);

  return (
    <div
      className="w-full h-screen p-8 grid grid-cols-2 grid-rows-4 gap-y-8 gap-x-8 items-center bg-(--secondary)"
      style={{ opacity }}
    >
      <div className="col-span-2 text-6xl text-(--highlight) text-center">
        Kontakt
      </div>
      <FooterText>Jakub Chudíček</FooterText>
      <FooterText>jakub.chudicek@seznam.cz</FooterText>
      <FooterText>+420605541942</FooterText>
      <FooterText>facebook</FooterText>
      <FooterText>insta?</FooterText>
      {children}
    </div>
  );
}

function Introduction({ scroll, children }: IntroProps) {
  const opacity = Math.min(1, Math.max(0, 1 - (scroll - 1)));

  return (
    <div
      className="bg-(--mid) w-full h-screen fixed pointer-events-none top-0 flex flex-col gap-y-16 justify-center items-center z-10"
      style={{ opacity }}
    >
      <div className="max-w-150 w-full h-80 bg-(--secondary)"></div>
      <div className="max-w-150 w-full text-center text-4xl text-(--highlight) ">
        {children}
      </div>
    </div>
  );
}

/*function sketchCircles(p5: P5CanvasInstance) {
  const width = 500;
  const height = 500;

  p5.setup = () => {
    p5.createCanvas(width, height);
    p5.frameRate(30);
  };

  const sin = (y: number, freq: number, amp: number, speed: number) =>
    Math.sin((y * freq) / 100 + p5.millis() * speed * 0.003) * amp;

  p5.draw = () => {
    p5.background(0, 0, 0, 0);
    p5.clear();
    p5.colorMode(p5.HSB);
    p5.strokeWeight(15);
    p5.noFill();

    for (let i = 0; i < 10; i++) {
      p5.stroke(5 + sin(i * 50, 1, 5, -1) + sin(i * 50, 3, 5, -1.5), 90, 60);
      p5.circle(
        width / 2,
        height / 2,
        (i + 1) * 45 + (sin(i * 50, 1, 5, -1) + sin(i * 50, 3, 5, -1.5)),
      );
    }
  };
}*/

function sketchCircularWaves(p5: P5CanvasInstance) {
  const width = 700;
  const height = 700;
  const sizeOfRings = 60;
  const numberOfRIngs = 5;
  const ringStrokeWeight = 10;
  const amplitude = 2;
  const STEP_SIZE = 15;

  p5.setup = () => {
    p5.createCanvas(width, height);
    p5.frameRate(24);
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

    for (let r = 1; r <= numberOfRIngs; r++) {
      p5.stroke(5 + r * 3, 90, 60);
      p5.beginShape();
      for (
        let theta = -STEP_SIZE;
        theta <= 360 + STEP_SIZE;
        theta += STEP_SIZE
      ) {
        const offset =
          sin(theta + r * 3, 5, amplitude * r, 50) +
          sin(-theta + r * 3, 9, amplitude * r * 0.7, 70) +
          sin(theta + r * 3, 13, amplitude * r * 0.5, 90);
        p5.curveVertex(
          width / 2 + p5.cos(theta) * (r * sizeOfRings + offset),
          height / 2 + p5.sin(theta) * (r * sizeOfRings + offset),
        );
      }
      p5.endShape();
    }
  };
}

export default function App() {
  const [scrollPosition, setScrollPosition] = useState(0);
  const [scrollPositionBot, setScrollPositionBot] = useState(0);

  return (
    <View
      setScrollPosition={setScrollPosition}
      setScrollPositionBot={setScrollPositionBot}
    >
      <Introduction scroll={scrollPosition}>
        Jsem student VUT a zajímám se o zvukařinu. Nabízím ozvučení menších
        akcí, na které by stačilo mé vlastní vybavení: např. vystoupení kapel v
        kavárnách a menších sálech, folklórní akce apod. Ideálně v okresech
        Hodonín a Uherské Hradiště.
      </Introduction>
      <Header scroll={scrollPosition}>
        <div className="w-175 h-175">
          <ReactP5Wrapper sketch={sketchCircularWaves} />
        </div>
      </Header>
      <Column>
        <div className="w-full h-screen" />
        <div className="w-full h-screen" />
        <Image tw="self-end" />
        <Image tw="self-start" />
        <Image tw="self-end" />
        <Image tw="self-start" />
        <Video link="ycHOE6UXHCo" tw="self-end"></Video>
        <Video link="nzBSAknzmUM" tw="self-start"></Video>
        <Video link="z1I-kh1ikDU" tw="self-end"></Video>
        <Video link="s7ZdJ6cOyf8" tw="self-start"></Video>
        <Video link="P0epy9k6zuY" tw="self-end"></Video>
        <Footer scrollPositionBot={scrollPositionBot} />
      </Column>
    </View>
  );
}
