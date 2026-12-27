export interface Project {
  id: string;
  title: string;
  description?: string;
  image: string;
  githubUrl?: string;
  liveDemoUrl?: string;
  destinationUrl?: string;
  isVisible: boolean;
  displayOrder: number;
}

const IMAGES = {
  animesearch:
    "https://lh3.googleusercontent.com/aida/ALJJyrBeMNDavofP-Jn-JPzLNlnqG47KLAoilnz4psLmbLl-Fb5B7ARIHjH0aMKmOFcby8_ktF8hOyNa8QGS3Gg2h1BacgwEFpCYHUJI_ZC02mrMOz-kKvlKOA1x1il5pzF4E9utYk4QOMQBaPwsQCuGUitm5Z4b8_fKjY4Hw-tOapC2kVxaEbFb-5zYb8CnUevX6iquQ3n53x-yrmLDMeirtJOHnGn3t1qR7ABqaxgbIe_qM_5LVd0M6qpSIl3tvN4",
  retype:
    "https://lh3.googleusercontent.com/aida/ALJJyrAs8RD-5Iu7dQBufz2QqYDaznd-nzKahw2dA2naU2gI1h6eDA33bqUc8d4v4heyj3ab_3Pa547eGnKKRH_ezZEsWc4Wco0Nv8WoOu7TtWHALx5g3m6nNE_7jXDiCr8zw7fwuIWbxFGrC8uY7fHTGLdn1uzaMLodF3e5FxM8d8IrYlNWOVsrMwvGmbXiDE8GF6Jkq9OwZ5dTWsMidoWDDyFa25HtWOR_QOKiIp2Cl9uno7Dcn7Fa-gYO",
  myquran:
    "https://lh3.googleusercontent.com/aida/ALJJyrBFSheJn9uJtoQpUqmDjeFwV_dHGw30JG653aqfq75yKaxk2rl1sPyRsflF91PJ3HRbRiYbHKlb-yDnWA-TaK6h8Hce3v529n6YOfAOTnhRwpitmS9cjiXakPdgGeCYHBgncCZRzzPl8iOoaFPnZSNo2N_F8q69Uugd-lilYlYBVfH_yWuSAa2RY3c7hPkf061amIFnlasEg9fEA-2QKsua5Qg2bDcLynSKRifNzJsqyg3ki-75uRjQ2Q",
  sessionspot:
    "https://lh3.googleusercontent.com/aida/ALJJyrD_HRSuCpQ2k-xtBsE-TXPDLRTCq6DBNQ2UW8hB8MuGLK0uVfz5osLKbrmI18kdynpBEMlyrHdDjemiKc3HWF3zDOZswT8lUKHUvvYOEWArkJb9S6nGticfWkfTW1rL8WBHce1G7W7_tVSRlg1msGqsnNz-zPKTvNqe10icye0ILaeDbXSpGufwiNc8qaE7ZMcfLhd15nQH_d_GD3iPQA6Ay2NKPvZpCW1MP1Aq08hgU3Rlm6yx-CRal2vDHiA",
} as const;

export const projects: Project[] = [
  {
    id: "animesearch",
    title: "Animesearch",
    description: "Anime search tool.",
    image: IMAGES.animesearch,
    isVisible: true,
    displayOrder: 1,
  },
  {
    id: "re-type",
    title: "re-type",
    description: "Typing trainer.",
    image: IMAGES.retype,
    isVisible: true,
    displayOrder: 2,
  },
  {
    id: "myquran",
    title: "MyQuran",
    description: "Quran reader application.",
    image: IMAGES.myquran,
    isVisible: true,
    displayOrder: 3,
  },
  {
    id: "sessionspot",
    title: "SessionSpot",
    description: "Meeting spot finder.",
    image: IMAGES.sessionspot,
    isVisible: true,
    displayOrder: 4,
  },
];
