export type ActiveWindow = {
  bounds: {
    height: number;
    width: number;
    x: number;
    y: number;
  };
  owner: {
    path: string;
    processId: number;
    bundleId?: string; // only on macOS
    name: string;
  };
  id: number;
  url?: string; // only for browsers
  memoryUsage?: number;
  platform: "macos" | "windows" | "linux";
  title: string;
};
