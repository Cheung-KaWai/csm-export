import { CameraControls, Environment } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { ExportMesh } from "./ExportMesh";
import { ShaderBaker } from "three-shader-baker/react";

export const Scene = () => {
  return (
    <Canvas>
      <CameraControls />
      <Environment preset="warehouse" environmentIntensity={2} />
      <ShaderBaker>
        <ExportMesh />
      </ShaderBaker>
    </Canvas>
  );
};
