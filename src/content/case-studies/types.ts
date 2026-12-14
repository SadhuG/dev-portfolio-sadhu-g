import type { ServiceId } from "../home";
import type { ImagePath } from "../images";

export type Pair = { desktop: ImagePath; phone: ImagePath; alt: string };

export type ScreenItem = Pair & {
  caption: string;
  span: "wide" | "narrow" | "full";
};

export type CaseStudy = {
  slug: "landon-co" | "om-jewellers" | "octoreal";
  name: string;
  label: string;
  intro: string;
  note: string;
  /** Four facts under the title; a fact may link and carry a second line. */
  facts: { label: string; value: string; href?: string; extra?: string }[];
  main: Pair;
  brief: string;
  did: { title: string; text: string }[];
  didImages: [Pair, Pair, Pair];
  screensSubline: string;
  screenRows: { part?: string; items: ScreenItem[] }[];
  outcome: {
    delivered: string;
    forBusinessLabel: string;
    forBusiness: string;
    forVisitors: string;
  };
  ending: { heading: string; body: string; used: ServiceId[] };
  /** One-line description shown when this study is the "next project". */
  nextLine: string;
  /** Scene of the following study, as drawn at the bottom of this page. */
  nextScene: Pair;
  metaDescription: string;
};
