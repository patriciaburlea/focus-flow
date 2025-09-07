export type ActiveWindow = {
  id: string;
  title: string;
  owner: {
    name: string;
    path: string;
  };
  bounds: string;
  platform: string;
  url: string | null;
};
