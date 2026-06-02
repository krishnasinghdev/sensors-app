// @ts-ignore -- global CSS is handled by the Expo/Metro bundler at runtime.
import "@/global.css";

import { Slot } from "expo-router";

export default function Layout() {
  return <Slot />;
}
