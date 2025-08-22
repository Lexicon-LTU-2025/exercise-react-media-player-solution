export interface ISong {
  album: string;
  albumCover: string;
  duration: number;
  id: string;
  name: string;
}

export const songs: ISong[] = [
  {
    id: '1',
    album: 'A Rocket to the moon',
    name: 'On your side',
    albumCover: '/on_your_side.jpg',
    duration: 217,
  },
  {
    id: '2',
    album: 'John Legend',
    name: 'Save the room',
    albumCover: '/john_legend_save_room.jpg',
    duration: 192,
  },
  {
    id: '3',
    album: 'John Legend',
    name: "We just don't care",
    albumCover: '/john_legend_dont_care.jpg',
    duration: 224,
  },
  {
    id: '4',
    album: 'Zedd & Aloe Blacc',
    name: 'Candyman ',
    albumCover: '/Candyman.webp',
    duration: 198,
  },
  {
    id: '5',
    album: "Rag'n'Bone Man",
    name: 'Human',
    albumCover: '/ragnbone_man.jpg',
    duration: 204,
  },
  {
    id: '6',
    album: 'Imagine Dragons',
    name: 'Shots (Broker Remix) ',
    albumCover: '/imagine_dragon_shots.jpg',
    duration: 209,
  },
];
