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
  VideoCardLeft,
  VideoCardRight,
  View,
} from "./components";
import { IsMobileContext } from "./Contexts";

const heightOfHiddenElems = 5981 - 5141.64990234375;

export default function App() {
  const [scrollPosition, setScrollPosition] = useState(0);
  //const [scrollPositionBot, setScrollPositionBot] = useState(0);
  const [scrollPositionPercentage, setScrollPositionPercentage] = useState(0);
  const scrollButtonOpacity = Math.max(0, 1 - scrollPosition * 1.5);
  const [trackY, setTrackY] = useState(false);
  const mousePosition = useMousePosition();
  const [isMobileLayout, setIsMobileLayout] = useState(
    window.matchMedia("(pointer: coarse)").matches || window.innerWidth < 1080,
  );

  const divRef: React.RefObject<HTMLDivElement | null> =
    useRef<HTMLDivElement>(null);

  window.addEventListener("resize", () => {
    if (
      (window.matchMedia("(pointer: coarse)").matches ||
        window.innerWidth < 800) !== isMobileLayout
    )
      setIsMobileLayout(!isMobileLayout);
  });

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
    <IsMobileContext.Provider value={isMobileLayout}>
      <View
        setScrollPosition={setScrollPosition}
        //setScrollPositionBot={setScrollPositionBot}
        setScrollPositionPercentage={setScrollPositionPercentage}
        ref={divRef}
        onMouseUp={() => setTrackY(false)}
      >
        <button
          onClick={() => scrollToPosition(window.innerHeight, true)}
          className="arrow-animation absolute h-fit w-20 z-40 bottom-5"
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
          <h2 className="text-center">
            Jsem student VUT zajímající se o&nbsp;zvukařinu.
          </h2>
          <p className="text-justify text-xl">
            Nabízím zvučení menších akcí, na které by stačilo mé vlastní audio
            vybavení: např. vystoupení kapel v&nbsp;kavárnách a&nbsp;menších
            sálech, folklórní akce apod. Ideálně v&nbsp;okresech Hodonín
            a&nbsp;Uherské Hradiště.
          </p>
        </Introduction>

        <Header scroll={scrollPosition}>
          <div className="text-(--highlight) text-center w-full max-w-250 h-fit z-11 p-4">
            <h1>Ozvučení Jakub&nbsp;Chudíček</h1>
          </div>
          <div className="w-150 h-150">
            <div className="w-150 h-150 absolute -translate-y-20 ">
              <ReactP5Wrapper sketch={sketchCircularWaves} />
            </div>
            <div className="h-100 w-100 absolute translate-x-12 translate-y-27 z-11">
              <img src="/images/jakub_logo5.svg" alt="logo" />
            </div>
          </div>
        </Header>

        <Column>
          <div className="w-full max-w-250 h-fit flex flex-col items-center gap-y-10">
            <Spacer />
            <Spacer />
            <ColumnTitle>
              <h2>Naše realizace</h2>
            </ColumnTitle>
            <VideoCardLeft
              link="C4Z0xa8XgJ0"
              title="Eldorádo"
              description="description vbhuaseuiqde gaehi u hgdiouhg aeilrh iough iuaehiouvh aeiruohgoua hoidsa"
            ></VideoCardLeft>
            <VideoCardRight
              link="2sQUx7_sLtI"
              title="Gravel on the Graves"
              description="description vbhuaseuiqde gaehi u hgdiouhg aeilrh iough iuaehiouvh aeiruohgoua hoidsa"
            ></VideoCardRight>
            <VideoCardLeft
              link="n-ez6qBCLfE"
              title="Mikulášská nadílka"
              description="description vbhuaseuiqde gaehi u hgdiouhg aeilrh iough iuaehiouvh aeiruohgoua hoidsa"
            ></VideoCardLeft>
            <VideoCardRight
              link="-4EeR-ZHGJM"
              title="Ženský sbor z Lipova"
              description="description vbhuaseuiqde gaehi u hgdiouhg aeilrh iough iuaehiouvh aeiruohgoua hoidsa"
            ></VideoCardRight>
            <VideoCardLeft
              link="JS-rpm6k_ZM"
              title="Akademie Lázně Hodonín"
              description="description vbhuaseuiqde gaehi u hgdiouhg aeilrh iough iuaehiouvh aeiruohgoua hoidsa"
            ></VideoCardLeft>
            <VideoCardRight
              link="wyfrZSLuKuA"
              title="Ženský sbor Háječek"
              description="description vbhuaseuiqde gaehi u hgdiouhg aeilrh iough iuaehiouvh aeiruohgoua hoidsa"
            ></VideoCardRight>
            <VideoCardLeft
              link="2EagxtYKYPc"
              title="Ženský sbor z Kněžduba"
              description="description vbhuaseuiqde gaehi u hgdiouhg aeilrh iough iuaehiouvh aeiruohgoua hoidsa"
            ></VideoCardLeft>
            <Footer />
          </div>
        </Column>
      </View>
    </IsMobileContext.Provider>
  );
}
