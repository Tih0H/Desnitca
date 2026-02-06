export default interface ITeamMember {
  id: number;
  name: string;
  surname: string;
  patronymic: string;
  role: string;
  additional_info: string;
  images: [
    {
      id: number;
      image: string;
      title: string;
    }
  ]
}
