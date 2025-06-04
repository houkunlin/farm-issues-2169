export function useModel(props: any): any {
  return {
    initialState: {},
    setInitialState: () => false,
  }
}

export function useAccess(): any {
  return {
    check: () => false,
  }
}
