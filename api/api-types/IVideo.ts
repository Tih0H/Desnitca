export default interface IVideo {
  id: number;
  title: string;
  video_url: string;
  description: string;
  time_since_published: string;
  view_count: number;
  playlist: number;
  thumbnail_default: string;
  thumbnail_medium: string;
  thumbnail_high: string;
};

export interface IVideosPlaylist {
  id: number;
  title: string;
  playlist_id: string;
  time_since_created: string;
  show: boolean;
  videos: IVideo[];
};
