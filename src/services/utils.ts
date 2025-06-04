export function usePanelTab() {
  return {
    goBack: () => {
      window.history.back();
    },
    closeCurrent: () => {
      window.history.back();
    },
  };
}
