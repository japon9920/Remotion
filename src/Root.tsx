import React from "react";
import { Composition } from "remotion";
import { DevisKitchen } from "./DevisKitchen";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="DevisKitchen"
        component={DevisKitchen}
        durationInFrames={1}
        fps={30}
        width={794}
        height={1123}
      />
    </>
  );
};
