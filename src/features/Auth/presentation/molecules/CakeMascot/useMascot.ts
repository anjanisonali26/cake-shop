import { useState } from "react";

export type MascotPose = "idle" | "watch" | "cover" | "peek";

/** Follows which field the shopper is in, so the mascot can react to it. */
export function useMascot() {
  const [zone, setZone] = useState<"" | "text" | "password">("");
  const [length, setLength] = useState(0);
  const [passwordVisible, setPasswordVisible] = useState(false);

  function follow(event: React.SyntheticEvent) {
    const element = event.target as HTMLInputElement;
    if (element.closest("[data-password]")) return setZone("password");
    if (element.type !== "text" && element.type !== "email") return setZone("");
    setZone("text");
    setLength(element.value.length);
  }

  const pose: MascotPose =
    zone === "password" ? (passwordVisible ? "peek" : "cover") : zone === "text" ? "watch" : "idle";
  // -1 looks left, 1 looks right: the eyes follow the text as it grows.
  const gaze = Math.min(length, 24) / 12 - 1;

  return {
    mascot: { pose, gaze },
    formProps: { onFocus: follow, onInput: follow, onBlur: () => setZone("") },
    setPasswordVisible,
  };
}
