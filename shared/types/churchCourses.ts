import { StaticImageData } from "next/image";

export type KapibaraSlider = {
  id: number;
  image: StaticImageData;
  title: string;
  subtitle: string;
}[];

export type TableItemsData = {
  id: number;
  date: string;
  time: string;
  theme: string;
  location: null | string;
  information: null | string;
}[];
