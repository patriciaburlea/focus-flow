export {};

declare global {
  interface Window {
    electronAPI: {
      startTracking: () => void;
      stopTracking: () => void;
      onMessage: (callback: (data: any) => void) => void;
      removeMessageListener: (callback: (data: any) => void) => void;
    };
  }
}
