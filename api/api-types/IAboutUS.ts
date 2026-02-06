export default interface IAboutUs {
  title_1: string;
  description_1: string;
  title_2: string;
  description_2: string;
  contacts: IContact[];
}

interface IContact {
  name: string;
  phone_number: string;
  telegram?: string;
  whatsapp?: string;
}
