import { useLayoutEffect, useRef, useState } from "react";
import { ReactP5Wrapper } from "react-p5-wrapper";
import "./App.css";
import { sketchCircularWaves, useMousePosition, linearStretch } from "./utils";
import {
  Column,
  ColumnTitle,
  Footer,
  Header,
  Introduction,
  Position,
  Scroller,
  Spacer,
  VideoCard,
  View,
} from "./components";

const heightOfHiddenElems = 5981 - 5141.64990234375;

export default function App() {
  const [scrollPosition, setScrollPosition] = useState(0);
  //const [scrollPositionBot, setScrollPositionBot] = useState(0);
  const [scrollPositionPercentage, setScrollPositionPercentage] = useState(0);
  const scrollButtonOpacity = Math.max(0, 1 - scrollPosition * 1.5);
  const [trackY, setTrackY] = useState(false);
  const mousePosition = useMousePosition();

  const divRef: React.RefObject<HTMLDivElement | null> =
    useRef<HTMLDivElement>(null);

  function scrollToPosition(y: number, smooth: boolean) {
    divRef.current?.scrollTo({
      top: y,
      behavior: smooth ? "smooth" : "instant",
    });
  }

  useLayoutEffect(() => {
    if (!trackY || !divRef.current) {
      return;
    }

    const scrollableHeight = divRef.current.scrollHeight - heightOfHiddenElems;

    const newScrollPosition =
      (linearStretch(
        mousePosition.y,
        50,
        window.innerHeight - 50,
        0,
        window.innerHeight,
        true,
      ) /
        window.innerHeight) *
      scrollableHeight;

    scrollToPosition(newScrollPosition, false);
  }, [trackY, mousePosition.y]);

  return (
    <View
      setScrollPosition={setScrollPosition}
      //setScrollPositionBot={setScrollPositionBot}
      setScrollPositionPercentage={setScrollPositionPercentage}
      ref={divRef}
      onMouseUp={() => setTrackY(false)}
    >
      <button
        onClick={() => scrollToPosition(window.innerHeight, true)}
        className="arrow-animation absolute h-fit w-25 z-40 bottom-5"
        style={{
          opacity: scrollButtonOpacity,
          pointerEvents: scrollButtonOpacity > 0 ? "auto" : "none",
        }}
      >
        <img src="/images/down_arrow.svg" alt="Down Arrow" />
      </button>

      <Scroller
        scrollPosition={scrollPositionPercentage}
        setTrackY={setTrackY}
      />

      <Introduction scroll={scrollPosition}>
        <p className="text-center">
          Jsem student VUT a&nbsp;zajímám se o&nbsp;zvukařinu.
        </p>
        <p className="text-justify">
          Nabízím zvučení menších akcí, na které by stačilo mé vlastní audio
          vybavení: např. vystoupení kapel v&nbsp;kavárnách a&nbsp;menších
          sálech, folklórní akce apod. Ideálně v&nbsp;okresech Hodonín
          a&nbsp;Uherské Hradiště.
        </p>
      </Introduction>

      <Header scroll={scrollPosition}>
        <div className="text-white font-bold text-center w-[80%] h-fit text-4xl">
          Ozvučení Jakub&nbsp;Chudíček
        </div>
        <div className="w-150 h-150">
          <div className="w-150 h-150 absolute">
            <ReactP5Wrapper sketch={sketchCircularWaves} />
          </div>
          <div className="h-120 w-120 absolute -translate-x-1 translate-y-48">
            <img src="/images/jakub_logo4.svg" alt="logo" />
          </div>
          <div className="h-20"></div>
        </div>
      </Header>

      <Column>
        <div className="w-full max-w-250 h-fit flex flex-col gap-y-8">
          <Spacer />
          <Spacer />
          <ColumnTitle />
          <VideoCard link="oeyay49SbQU" position={Position.right}></VideoCard>
          <VideoCard link="6ccZKy8qxYc" position={Position.left}></VideoCard>
          <VideoCard link="ycHOE6UXHCo" position={Position.right}></VideoCard>
          <VideoCard link="nzBSAknzmUM" position={Position.left}></VideoCard>
          <VideoCard link="z1I-kh1ikDU" position={Position.right}></VideoCard>
          <VideoCard link="s7ZdJ6cOyf8" position={Position.left}></VideoCard>
          <VideoCard link="P0epy9k6zuY" position={Position.right}></VideoCard>
          <Footer />
        </div>
      </Column>
    </View>
  );
}
