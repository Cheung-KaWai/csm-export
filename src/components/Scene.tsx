import { CameraControls, Environment } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { ExportMesh } from "./ExportMesh";

export const Scene = () => {
  return (
    <Canvas>
      <CameraControls />
      <Environment preset="warehouse" environmentIntensity={2} />
      <ExportMesh />
    </Canvas>
  );
};
