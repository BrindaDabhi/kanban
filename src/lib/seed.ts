export type Tag = { id: string; label: string };
export type CardItem = {
  id: string;
  title: string;
  project?: string;
  number?: string;
  tags?: string[];
  color: string;
  avatars?: string[];
};

export type ColumnItem = {
  id: string;
  title: string;
  items: CardItem[];
};

export const seedColumns: ColumnItem[] = [
  {
    id: "col-1",
    title: "Not Started",
    items: [
      {
        id: "c-1",
        title: "Inbox Design",
        project: "CHRONOS",
        color: "green",
        number: "TICKET #1",
        tags: ["Design", "Blocker"],
        avatars: ["https://i.pravatar.cc/40?img=1"],
      },
      {
        id: "c-2",
        title: "Inbox Infrastructure",
        project: "CHRONOS",
        color: "green",
        number: "TICKET #2",
        tags: ["Backend"],
        avatars: [
          "https://i.pravatar.cc/40?img=2",
          "https://i.pravatar.cc/40?img=3",
        ],
      },
      {
        id: "c-3",
        title: "Build Conversation Module",
        project: "CHRONOS",
        color: "green",
        number: "TICKET #8",
        tags: ["Frontend", "data"],
        avatars: [
          "https://i.pravatar.cc/40?img=4",
          "https://i.pravatar.cc/40?img=5",
        ],
      },
    ],
  },
  {
    id: "col-2",
    title: "In Progress",
    items: [
      {
        id: "c-4",
        title: "Setup redux structure",
        project: "PHOENIX",
        color: "green",
        number: "TICKET #10",
        avatars: ["https://i.pravatar.cc/40?img=6"],
      },
      {
        id: "c-5",
        title: "Setup co-pilot API's",
        project: "LABS",
        color: "green",
        number: "TICKET #3",
        tags: ["Backend", "API"],
        avatars: ["https://i.pravatar.cc/40?img=7"],
      },
      {
        id: "c-6",
        title: "Build co-pilot UI",
        project: "LABS",
        color: "green",
        number: "TICKET #4",
        tags: ["Frontend", "UI"],
        avatars: ["https://i.pravatar.cc/40?img=8"],
      },
      {
        id: "c-7",
        title: "Notification Module",
        project: "CHRONOS",
        color: "green",
        number: "TICKET #5",
        avatars: [
          "https://i.pravatar.cc/40?img=9",
          "https://i.pravatar.cc/40?img=10",
        ],
      },
      {
        id: "c-8",
        title: "Editor Design",
        project: "PHOENIX",
        color: "green",
        number: "TICKET #11",
        tags: ["Design", "Frontend"],
        avatars: ["https://i.pravatar.cc/40?img=11"],
      },
    ],
  },
  {
    id: "col-3",
    title: "Under Review",
    items: [
      {
        id: "c-9",
        title: "Project table API tests",
        project: "CHRONOS",
        color: "green",
        number: "TICKET #6",
        tags: ["API", "Backend", "Testing"],
        avatars: ["https://i.pravatar.cc/40?img=12"],
      },
      {
        id: "c-10",
        title: "Project table fixes",
        project: "CHRONOS",
        color: "green",
        number: "TICKET #9",
        avatars: [
          "https://i.pravatar.cc/40?img=13",
          "https://i.pravatar.cc/40?img=14",
          "https://i.pravatar.cc/40?img=15",
        ],
      },
    ],
  },
  {
    id: "col-4",
    title: "Shipped",
    items: [
      {
        id: "c-11",
        title: "Public view links",
        project: "LUMOS",
        color: "green",
        number: "TICKET #7",
        tags: ["Frontend", "Backend"],
        avatars: ["https://i.pravatar.cc/40?img=16"],
      },
      {
        id: "c-12",
        title: "Command center UI testing",
        project: "LABS",
        color: "green",
        number: "TICKET #3",
        tags: ["UI", "Frontend", "Testing"],
        avatars: ["https://i.pravatar.cc/40?img=17"],
      },
      {
        id: "c-13",
        title: "Notifictions Phase",
        project: "CHRONOS",
        color: "green",
        number: "TICKET #4",
        avatars: ["https://i.pravatar.cc/40?img=18"],
      },
    ],
  },
];
