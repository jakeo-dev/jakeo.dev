import CommonHead from "@/components/CommonHead";
import TopTrack from "@/components/TopTrack";
import Image from "next/image";

import type { GetStaticProps } from "next";
import { getTopTrack } from "@/lib/lastfm";
import type { TopTrack as TopTrackType } from "@/lib/lastfm";

import localFont from "next/font/local";
import Link from "next/link";
const handwriting = localFont({
  src: "../fonts/Jakes_Handwriting_V4.2-Regular.ttf",
  display: "swap",
  variable: "--font-handwriting",
});

export const getStaticProps: GetStaticProps<{
  track: TopTrackType | null;
}> = async () => {
  const track = await getTopTrack();
  return {
    props: { track },
    revalidate: 21600, // ISR: revalidate every 6 hours
  };
};

export default function Home({ track }: { track: TopTrackType | null }) {
  return (
    <>
      {/* head */}
      <CommonHead>
        <title>Jake Orchanian</title>
        <meta property="og:title" content="Jake Orchanian" />
        <meta
          property="og:description"
          content="I'm a Computer Science student at Cal Poly SLO who builds digital things."
        />
        <meta name="theme-color" content="#83b5d3" />
        <meta
          property="og:image"
          content="https://jakeo.dev/logos/j-logo-blue.png"
        />
      </CommonHead>

      {/* about me */}
      <div className="section">
        <h1 className="sub0title mt-0">
          <span
            className={`${handwriting.className} sub0title mt-0 text-[1.55rem] leading-0 font-bold md:text-[1.95rem]`}
          >
            Jake Orchanian
          </span>
        </h1>

        <p className="text">
          I'm a Computer Science student at{" "}
          <a
            href="https://ceng.calpoly.edu/"
            target="_blank"
            className="link"
            rel="noopener noreferrer"
          >
            Cal Poly SLO
          </a>
          .
        </p>
        <p className="text">
          I built Pairckle (a ranking tool), Everydle (a Wordle-based game), and
          more. I've also worked on Aura Farm, an app that encourages students
          to explore Cal Poly. Most of my projects are open source{" "}
          <a
            href="https://github.com/jakeo-dev?tab=repositories&sort=stargazers"
            target="_blank"
            className="link"
            rel="noopener noreferrer"
          >
            on GitHub
          </a>
          , with the most notable ones featured here on this website.
        </p>
        <p className="text">
          My top song this year is{" "}
          <a
            href="https://open.spotify.com/track/3csi3SryPTup0NhtRKidsm"
            target="_blank"
            className="link"
            rel="noopener noreferrer"
          >
            When the Chips are Down
          </a>{" "}
          from Hadestown.
        </p>
      </div>

      {/* pairckle */}
      <div className="section flow-root w-full">
        <Image
          src={require("/public/images/pairckle-ss-small.png")}
          alt="A Pairckle ranking of the best types of fries"
          className="fade-edges float-left -mt-4 mr-3 h-min w-7/12 rounded-xl sm:w-1/2 md:mr-6 md:w-5/12"
        />
        <h2 className="sub1title mt-0">Pairckle</h2>
        <p className="text md:text-balance">
          Rank your favorite things easily, accurately, and pairwisely with{" "}
          <Link href="/projects/pairckle" className="internal-link">
            Pairckle
          </Link>
          .
        </p>
        <p className="text md:text-balance">
          Instead of dragging and dropping into different tiers, Pairckle uses
          pairwise comparisons to create a more accurate ranking, with a clear
          winner, loser, and everything in between.
        </p>
      </div>

      {/* everydle */}
      <div className="section flow-root w-full max-w-[38rem] sm:pt-0">
        {/* smaller top margin on bigger screen because it makes more sense visually */}
        <Image
          src={require("/public/images/everydle-ss-small.png")}
          alt="A single game of Wordle inside Everydle being solved"
          className="fade-edges-tall float-right -mt-4 ml-3 h-min w-1/3 rounded-xl sm:w-[29%] md:ml-6 md:w-1/4"
        />
        <h2 className="sub1title mt-0 text-right">Everydle</h2>
        <p className="text text-right md:text-balance">
          When Dordle, Quordle, Octordle, Sedecordle, Duotrigordle, and
          Sexaginta-quattordle aren't enough, there's{" "}
          <Link href="/projects/everydle" className="internal-link">
            Everydle
          </Link>
          .
        </p>
        <p className="text text-right md:text-balance">
          No longer do you need to SPEND{" "}
          <span className="subtext not-italic">[2060]</span> five minutes
          solving the DAILY <span className="subtext not-italic">[1359]</span>{" "}
          Wordle; just play all two thousand of them at once in one extremely
          long sitting, and NEVER{" "}
          <span className="subtext not-italic">[1746]</span> WORRY{" "}
          <span className="subtext not-italic">[2099]</span> ABOUT{" "}
          <span className="subtext not-italic">[2158]</span> missing a day AGAIN{" "}
          <span className="subtext not-italic">[0270]</span>.
        </p>
      </div>

      <Link
        href="/projects"
        className="section group/link flex cursor-pointer items-center justify-center gap-1"
      >
        <span className="internal-link hidden text-xl no-underline md:inline">
          See more of what I've done
        </span>
        <span className="internal-link text-lg no-underline md:hidden">
          See all projects
        </span>
        <div className="group/img relative">
          <Image
            src={require("/public/images/long-squiggly-arrow.png")}
            alt="A long squiggly arrow"
            className="invisible absolute h-8 w-min transition-all duration-300 group-hover/img:invisible group-hover/img:opacity-0 group-hover/link:invisible group-hover/link:opacity-0 md:visible md:h-10"
          />
          <Image
            src={require("/public/images/long-squiggly-arrow-blue.png")}
            alt="A long blue squiggly arrow"
            className="visible h-8 w-min opacity-100 transition-all duration-300 group-hover/img:visible group-hover/img:opacity-100 group-hover/link:visible group-hover/link:opacity-100 md:invisible md:h-10 md:opacity-0"
          />
        </div>
      </Link>
    </>
  );
}
