export default interface IPartners {
  id: number;
  name: string;
  description: string;
  website: string;
  images: IPartnersImage[]
}

interface IPartnersImage {
  id: number;
  image: string;
  title: string;
}
