export interface ISearchPartners {
  name: string;
  description: string;
  website: string;
  url: string;
  preview_image: string;
}

export interface ISearchComics {
  title: string;
  description: string;
  url: string;
  preview_image: string;
}

export interface ISearchCourses {
  title: string;
  url: string;
}

export interface ISearchClasses {
  title: string;
  text: string;
  url: string;
  preview_image: string;
}

export interface ISearchArticles {
  title: string;
  text: string;
  url: string;
  preview_image: string;
}

export interface ISearchExcursions {
  title: string;
  description: string;
  url: string;
  preview_image: string;
}

export interface ISearchFaqs {
  question: string;
  answer: string;
  url: string;
}

export interface ISearchTemple {
  title: string;
  short_title: string;
  url: string;
  preview_image: string;
}

export interface ISearchSceduleDetails {
  name: string;
  url: string;
}

export interface ISearchTeamMembers {
  name: string;
  surname: string;
  role: string;
  url: string;
  preview_image: string;
}

export interface ISearchNews {
  slug: string;
  title: string;
  text: string;
  url: string;
  preview_image: string;
}

export interface ISearchVideos {
  title: string;
  description: string;
  video_url: string;
  url: string;
}

// export interface ISearchPlaylists {
//   title: string;
//   url: string;
// }

export interface ISearchCommunities {
  title: string;
  address: string;
  displayable_address: string;
  latitude: number;
  longitude: number;
  url: string;
  preview_image: string;
}

export default interface ISearchResult {
  query: string;
  partners?: ISearchPartners[];
  comics?: ISearchComics[];
  courses?: ISearchCourses[];
  classes?: ISearchClasses[];
  articles?: ISearchArticles[];
  excursions?: ISearchExcursions[];
  faqs?: ISearchFaqs[];
  temple?: ISearchTemple[];
  service_type?: ISearchSceduleDetails[];
  additional_info?: ISearchSceduleDetails[];
  team_members?: ISearchTeamMembers[];
  volunteers?: ISearchTeamMembers[];
  news?: ISearchNews[];
  videos?: ISearchVideos[];
  // playlists?: ISearchPlaylists[];
  community?: ISearchCommunities[];
}
