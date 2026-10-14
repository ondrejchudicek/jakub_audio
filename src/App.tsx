import { useRef, useState, type ReactNode, type UIEvent } from "react";
import { ReactP5Wrapper, type P5CanvasInstance } from "react-p5-wrapper";
import "./App.css";

interface ViewProps {
  setScrollPosition: (y: number) => void;
  setScrollPositionBot: (y: number) => void;
  setScrollPositionPercentage: (y: number) => void;
  ref: React.RefObject<HTMLDivElement | null>;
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
  setScrollPositionPercentage,
  ref,
  children,
}: ViewProps) {
  function handleScroll(event: UIEvent<HTMLDivElement>) {
    const heightOfHiddenElems = 5981 - 5141.64990234375;

    setScrollPosition(event.currentTarget.scrollTop / window.innerHeight);
    setScrollPositionBot(
      (event.currentTarget.scrollHeight -
        event.currentTarget.scrollTop -
        heightOfHiddenElems) /
        window.innerHeight,
    );
    setScrollPositionPercentage(
      event.currentTarget.scrollTop /
        (event.currentTarget.scrollHeight - heightOfHiddenElems),
    );
  }

  return (
    <div
      className="overflow-y-scroll overflow-x-hidden scrollbar-none w-full h-screen flex flex-col items-center bg-(--dark)"
      onScroll={handleScroll}
      ref={ref}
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
  const opacity = Math.max(0, 1 - scroll * 1.5);

  return (
    <div
      className={`bg-(--mid) w-full h-screen fixed pointer-events-auto top-0 z-10`}
      style={{ opacity }}
    >
      <div className="h-full w-full flex justify-center items-center translate-x-10 -translate-y-10">
        {children}
      </div>
    </div>
  );
}

function Spacer() {
  return <div className="w-full h-screen pointer-events-none" />;
}

function Image({ tw = "" }: ImageProps) {
  const cn: string = `bg-(--secondary) max-w-150 w-full aspect-3/2 ${tw}`;
  return <div className={cn}></div>;
}

function Video({ link, tw = "" }: VideoProps) {
  return (
    <iframe
      className={`max-w-150 w-full aspect-video ${tw}`}
      src={`https://www.youtube.com/embed/${link}`}
    ></iframe>
  );
}

function ColumnTitle({ scrollPosition }: { scrollPosition: number }) {
  const fontSize = Math.min(6, Math.max(2, 6 - (scrollPosition - 1) * 3));
  return (
    <div
      className={`w-full h-20 text-center text-5xl text text-heavy text-(--highlight)`}
      style={{ fontSize: `${fontSize}rem` }}
    >
      Ukázky mých ozvučení
    </div>
  );
}

function FooterText({ children }: FooterTextProps) {
  return <div className="text-(--highlight) text-2xl h-fit">{children}</div>;
}

function Footer({ scrollPositionBot, children }: FooterProps) {
  const opacity = Math.max(0, 1 - scrollPositionBot * 2);

  return (
    <div
      className={`w-full max-w-250 h-[50dvh] flex justify-center bg-(--secondary) `}
      style={{ opacity }}
    >
      <div className="h-full w-[50%] min-w-20 flex flex-col gap-y-4 justify-center">
        <div className="text-4xl text-(--highlight) text-center pb-2">
          Kontakt
        </div>
        <hr className="border-(--highlight) w-full h-1 pb-2" />
        <FooterText>Jakub Chudíček</FooterText>
        <FooterText>jakub.chudicek1@gmail.com</FooterText>
        <FooterText>+420733403734</FooterText>
        <FooterText>
          <a href="https://www.facebook.com/ozvucenizvukjakubchudicek">
            facebook
          </a>
        </FooterText>
        <FooterText>
          <a href="https://www.youtube.com/@Jiri327/videos">youtube</a>
        </FooterText>
      </div>
      {children}
    </div>
  );
}

function Introduction({ scroll, children }: IntroProps) {
  const opacity = Math.min(1, Math.max(0, 1 - (scroll - 1)));

  return (
    <div
      className={`bg-(--mid) w-full h-screen fixed pointer-events-none top-0 flex flex-col gap-y-16 justify-center items-center z-10`}
      style={{ opacity }}
    >
      <div className="max-w-150 w-full h-fit overflow-hidden flex">
        <img
          src="public/screenshot-2026-10-09_11-27-581.png"
          alt="Portrait"
          className="w-full h-auto object-contain block"
        />
      </div>
      <div className="max-w-150 w-full text-justify text-2xl/snug text-(--highlight) flex flex-col gap-y-6">
        {children}
      </div>
    </div>
  );
}

function Scroller({ scrollPosition }: { scrollPosition: number }) {
  const top =
    scrollPosition * (window.innerHeight - 80) - (window.innerHeight - 80);

  return (
    <div
      className="fixed right-0 z-30 grid grid-col grid-rows-[1fr_5rem] items-center w-10 h-full pointer-events-none"
      style={{ top }}
    >
      <svg className="w-full h-full flex items-center">
        <rect
          x="16"
          y="0"
          width="1"
          height="100%"
          stroke="#ffae00"
          stroke-width="3"
        />
      </svg>
      <img src="public/jakub_logo_scroll3.svg" alt="" className="h-full" />
    </div>
  );
}

function sketchCircularWaves(p5: P5CanvasInstance) {
  const width = 700;
  const height = 700;
  const sizeOfRings = 50;
  const numberOfRIngs = 5;
  const ringStrokeWeight = 10;
  const amplitude = 2;
  const STEP_SIZE = 15;
  const radiusOffset = 50;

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
          width / 2 + p5.cos(theta) * (r * sizeOfRings + offset + radiusOffset),
          height / 2 +
            p5.sin(theta) * (r * sizeOfRings + offset + radiusOffset),
        );
      }
      p5.endShape();
    }
  };
}

export default function App() {
  const [scrollPosition, setScrollPosition] = useState(0);
  const [scrollPositionBot, setScrollPositionBot] = useState(0);
  const [scrollPositionPercentage, setScrollPositionPercentage] = useState(0);
  const scrollButtonOpacity = Math.max(0, 1 - scrollPosition * 1.5);

  const divRef: React.RefObject<HTMLDivElement | null> =
    useRef<HTMLDivElement>(null);

  const scrollToPosition = () => {
    if (!divRef.current) {
      console.log("fkc");
      return;
    }

    divRef.current.scrollTo({
      top: window.innerHeight, // Scroll 200 pixels from the top
      behavior: "smooth", // Or "instant"
    });
  };

  return (
    <View
      setScrollPosition={setScrollPosition}
      setScrollPositionBot={setScrollPositionBot}
      setScrollPositionPercentage={setScrollPositionPercentage}
      ref={divRef}
    >
      <button
        onClick={scrollToPosition}
        className="arrow-animation absolute h-fit w-25 z-40 bottom-5"
        style={{
          opacity: scrollButtonOpacity,
          pointerEvents: scrollButtonOpacity > 0 ? "auto" : "none",
        }}
      >
        <img src="public/down_arrow.svg" alt="Down Arrow" />
      </button>
      <Scroller scrollPosition={scrollPositionPercentage} />
      <Introduction scroll={scrollPosition}>
        <p className="text-center">
          Jsem student VUT a zajímám se o zvukařinu.
        </p>
        <p className="text-justify">
          Nabízím ozvučení menších akcí, na které by stačilo mé vlastní
          vybavení: např. vystoupení kapel v kavárnách a menších sálech,
          folklórní akce apod. Ideálně v okresech Hodonín a Uherské Hradiště.
        </p>
      </Introduction>
      <Header scroll={scrollPosition}>
        <div className="w-175 h-175">
          <ReactP5Wrapper sketch={sketchCircularWaves} />
        </div>
        <div className="absolute h-150 w-150 -translate-x-20 translate-y-40">
          <img src="public/jakub_logo4.svg" alt="logo" />
        </div>
      </Header>

      <Column>
        <Spacer />
        <Spacer />
        <ColumnTitle scrollPosition={scrollPosition}></ColumnTitle>
        <Video link="oeyay49SbQU" tw="self-end"></Video>
        <Video link="6ccZKy8qxYc" tw="self-start"></Video>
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
