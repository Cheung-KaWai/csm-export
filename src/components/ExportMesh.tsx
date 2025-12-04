import { MeshStandardMaterial } from "three";
import CustomShaderMaterial from "three-custom-shader-material";

export const ExportMesh = () => {
  return (
    <mesh>
      <boxGeometry />
      <CustomShaderMaterial baseMaterial={MeshStandardMaterial} />
    </mesh>
  );
};
