
export interface Song {
  id: string;
  title: string;
  artist: string;
  album: string;
  coverUrl: string;
  duration: number; // in seconds
  audioUrl: string;
  genre?: string;
}

export interface Playlist {
  id: string;
  name: string;
  description: string;
  songs: Song[];
  isAiGenerated?: boolean;
}

export enum PlayerState {
  PLAYING = 'PLAYING',
  PAUSED = 'PAUSED',
  STOPPED = 'STOPPED'
}
