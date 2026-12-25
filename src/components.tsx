import { useState, type ReactNode, type UIEvent } from "react";
import CopyText from "./CopyText";
import { useIsMobileContext } from "./Contexts";

const heightOfHiddenElems = 5981 - 5141.64990234375;

export function View({
  setScrollPosition,
  //setScrollPositionBot,
  setScrollPositionPercentage,
  onMouseUp,
  ref,
  children,
}: {
  setScrollPosition: (y: number) => void;
  //setScrollPositionBot: (y: number) => void;
  setScrollPositionPercentage: (y: number) => void;
  onMouseUp: () => void;
  ref: React.RefObject<HTMLDivElement | null>;
  children?: ReactNode;
}) {
  function handleScroll(event: UIEvent<HTMLDivElement>) {
    setScrollPosition(event.currentTarget.scrollTop / window.innerHeight);
    /*setScrollPositionBot(
      (event.currentTarget.scrollHeight -
        event.currentTarget.scrollTop -
        heightOfHiddenElems) /
        window.innerHeight,
    );*/
    setScrollPositionPercentage(
      event.currentTarget.scrollTop /
        (event.currentTarget.scrollHeight - heightOfHiddenElems),
    );
  }

  return (
    <div
      className="overflow-y-scroll overflow-x-hidden scrollbar-none w-full h-screen flex flex-col items-center bg-(--dark)"
      onScroll={handleScroll}
      onMouseUp={onMouseUp}
      onTouchEnd={onMouseUp}
      ref={ref}
    >
      {children}
    </div>
  );
}

export function Header({
  scroll,
  children,
}: {
  scroll: number;
  children?: ReactNode;
}) {
  function opacity() {
    return Math.max(0, 1 - scroll * 1.5);
  }

  return (
    <div
      className={`bg-(--mid) w-full h-screen fixed pointer-events-auto top-0 z-10`}
      style={{ opacity: opacity() }}
    >
      <div className="h-full w-full flex justify-evenly flex-col pt-10 items-center">
        {children}
      </div>
      <img
        src="/images/header-image-1.jpg"
        alt="Úvodní fotka"
        className="fixed w-full h-full object-cover opacity-30 top-0 left-0 z-10"
      />
    </div>
  );
}

export function Introduction({
  scroll,
  children,
}: {
  scroll: number;
  children?: ReactNode;
}) {
  const opacity = Math.min(1, Math.max(0, 1 - (scroll - 1)));

  return (
    <div
      className={`bg-(--mid) w-full h-screen fixed p-4 pointer-events-none top-0 flex flex-col gap-y-16 justify-center items-center z-10`}
      style={{
        opacity,
      }}
    >
      <img
        src="/images/header-image-1.jpg"
        alt="Úvodní fotka"
        className="fixed w-full h-full object-cover opacity-20 top-0 left-0"
      />
      <div className="w-dvw h-dvh fixed backdrop-blur-sm z-11"></div>
      <div className="max-w-150 w-full text-justify z-12 text-2xl/snug text-(--highlight) flex flex-col gap-y-20">
        {children}
      </div>
    </div>
  );
}

export function Column({ children }: { children?: ReactNode }) {
  return (
    <div className="w-full h-fit z-20 flex flex-col items-center">
      {children}
    </div>
  );
}

export function Image({ tw = "" }: { tw?: string }) {
  const cn: string = `bg-(--secondary) max-w-150 w-full aspect-3/2 ${tw}`;
  return <div className={cn}></div>;
}

export const Position = {
  left: "left",
  right: "right",
  center: "center",
};

export function VideoCardCenter({
  link,
  title,
  description,
}: {
  link: string;
  title: string;
  description: string;
}) {
  return (
    <div className="w-[98%] h-fit flex flex-col gap-y-4 rounded-lg">
      <Video link={link} />
      <div className="text-(--highlight) w-full flex flex-col items-center text-left gap-y-10 p-4 pl-10 pr-10 pb-4">
        <p className="text-4xl text-center">{title}</p>
        <p className="w-full text-2xl">{description}</p>
        <div className="w-[50%] h-1 border-b border-white"></div>
      </div>
    </div>
  );
}

export function VideoCardLeft({
  link,
  title,
  description,
}: {
  link: string;
  title: string;
  description: string;
}) {
  if (useIsMobileContext())
    return (
      <VideoCardCenter link={link} title={title} description={description} />
    );
  return (
    <div className="w-full h-fit p-4 grid grid-cols-[2fr_1fr] gap-x-10">
      <Video link={link} />
      <div className="text-(--highlight) w-full flex flex-col gap-y-10 pt-2">
        <p className="text-4xl text-center">{title}</p>
        <p className="text-2xl">{description}</p>
      </div>
    </div>
  );
}

export function VideoCardRight({
  link,
  title,
  description,
}: {
  link: string;
  title: string;
  description: string;
}) {
  if (useIsMobileContext())
    return (
      <VideoCardCenter link={link} title={title} description={description} />
    );
  return (
    <div className="w-full h-fit p-4 grid grid-cols-[1fr_2fr] gap-x-10 pb-2">
      <div className="text-(--highlight) w-full flex flex-col gap-y-10">
        <p className="text-4xl text-center">{title}</p>
        <p className="text-2xl">{description}</p>
      </div>
      <Video link={link} />
    </div>
  );
}

function YouTubeEmbed({ link }: { link: string }) {
  const [playing, setPlaying] = useState(false);

  const thumbnail = `https://i.ytimg.com/vi/${link}/hqdefault.jpg`;

  if (playing) {
    return (
      <iframe
        className={`max-w-150 w-full aspect-video`}
        src={`https://www.youtube-nocookie.com/embed/${link}?autoplay=1`}
        title="Youtube video s ukázkou"
        allow="encrypted-media; picture-in-picture"
        allowFullScreen
      />
    );
  }

  return (
    <div
      onClick={() => setPlaying(true)}
      style={{
        position: "relative",
        aspectRatio: "16 / 9",
        cursor: "pointer",
        backgroundImage: `url(${thumbnail})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
      className="flex justify-center"
    >
      <img
        src="/images/play-button2.svg"
        alt="Přehrát video"
        className="w-[25%] h-auto object-contain block"
      />
    </div>
  );
}

export function Video({ link, tw = "" }: { link: string; tw?: string }) {
  return (
    <div
      className={`w-full aspect-video rounded-lg overflow-hidden ${tw}`}
      /*src={`https://www.youtube.com/embed/${link}`}
      title="Youtube video s ukázkou"
      loading="lazy"
      allowFullScreen*/
    >
      <YouTubeEmbed link={link} />
    </div>
  );
}

export function ColumnTitle() {
  return (
    <div className="w-full h-28 flex justify-center items-end">
      <div
        className={`w-[80%] h-fit pb-8 text-5xl text text-center text-bold text-(--highlight)`}
        style={{ fontSize: `3rem` }}
      >
        Naše realizace
      </div>
    </div>
  );
}

export function FooterText({ children }: { children?: ReactNode }) {
  return (
    <div className="text-(--highlight) text-2xl h-fit selectable">
      {children}
    </div>
  );
}

export function Footer({ children }: { children?: ReactNode }) {
  const opacity = 1; // Math.max(0, 1 - scrollPositionBot * 2);

  return (
    <div
      style={{ opacity }}
      className={`w-full max-w-250 h-dvh flex justify-center bg-(--dark) rounded-t-lg `}
    >
      <div className="h-full w-[80%] max-w-150 flex flex-col gap-y-4 justify-center">
        <div className="w-fit h-fit text-5xl bg-(--secondary) text-(--highlight) text-center p-4 pl-6 pr-6 ml-auto mr-auto rounded-lg selectable">
          Kontaktujte mě
        </div>
        <hr className="border-(--highlight) w-full h-1 pb-10 mt-10" />
        <FooterText>
          <CopyText text="Jakub Chudíček" />
        </FooterText>
        <FooterText>
          <CopyText text="jakub.chudicek1@gmail.com" />
        </FooterText>
        <FooterText>
          <CopyText text="+420733403734" />
        </FooterText>
        <FooterText>
          <a href="https://www.facebook.com/ozvucenizvukjakubchudicek">
            Facebook
          </a>
        </FooterText>
        <FooterText>
          <a href="https://www.youtube.com/@Zvuka%C5%99JakubChud%C3%AD%C4%8Dek">
            Youtube
          </a>
        </FooterText>
      </div>
      {children}
    </div>
  );
}

export function Spacer() {
  return <div className="w-full h-screen pointer-events-none" />;
}

export function Scroller({
  scrollPosition,
  setTrackY,
}: {
  scrollPosition: number;
  setTrackY: (y: boolean) => void;
}) {
  const top =
    scrollPosition * (window.innerHeight - 80) - (window.innerHeight - 80);

  return (
    <div
      className="fixed right-0 top-0 z-30 w-10 h-full overflow-hidden"
      onMouseDown={() => setTrackY(true)}
      onTouchStart={() => setTrackY(true)}
      onMouseUp={() => setTrackY(false)}
      onTouchEnd={() => setTrackY(false)}
    >
      <div
        className="absolute grid grid-col grid-rows-[1fr_5rem] items-center w-10 h-full"
        style={{ top }}
      >
        <svg className="w-full h-full flex items-center">
          <rect
            x="16"
            y="0"
            width="1"
            height="100%"
            stroke="#ffae00"
            strokeWidth="2"
          />
        </svg>
        <img
          src="/images/jakub_logo_scroll3.svg"
          alt="Logo Zvukař Jakub Chudíček"
          className="h-full"
          draggable="false"
        />
      </div>
    </div>
  );
}
