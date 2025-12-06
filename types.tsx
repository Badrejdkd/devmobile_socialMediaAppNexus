// navigation/types.ts
export type RootStackParamList = {
  index: undefined;
  login: undefined;
  signup: undefined;
  home: undefined;
  // Ajoute toutes tes routes ici
};

// Étendre les types de React Navigation
declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}