export {}; // ensures this file is treated as a module

declare global {
  interface Window {
    electronAPI: {
      getActiveApp: () => Promise<any>;
      // logWindowActivity: (data: any) => void;
      // add more exposed functions here if needed
    };
  }
}
