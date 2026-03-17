/**
 * Định nghĩa kiểu cho các tham số màn hình (route params).
 * Thêm màn hình mới tại đây khi cần.
 */

export type RootStackParamList = {
  HomeTabs: undefined;
  Detail: { day: { id: string; name: string; date: string } };
  History: undefined;
};

export type HomeTabParamList = {
  Home: undefined;
  Settings: undefined;
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
