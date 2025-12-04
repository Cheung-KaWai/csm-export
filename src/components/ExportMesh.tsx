import { Color, MeshStandardMaterial, RepeatWrapping, SRGBColorSpace, Uniform } from "three";
import CustomShaderMaterial from "three-custom-shader-material";
import vertexShader from "../shaders/vertex.glsl";
import fragmentShader from "../shaders/fragment.glsl";
import { useTexture } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { useMemo } from "react";

export const ExportMesh = () => {
  const gl = useThree((state) => state.gl);
  const map = useTexture("/oak.jpg", (tex) => {
    tex.colorSpace = SRGBColorSpace;
    tex.wrapS = tex.wrapT = RepeatWrapping;
    tex.anisotropy = gl.capabilities.getMaxAnisotropy();
  });

  const uniforms = useMemo(
    () => ({
      uSideColor: new Uniform(new Color(1, 0, 0)),
      uScale: new Uniform(0.5),
    }),
    []
  );
  return (
    <mesh>
      <sphereGeometry args={[2, 32, 32]} />
      <CustomShaderMaterial
        baseMaterial={MeshStandardMaterial}
        map={map}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        roughness={0.5}
        metalness={1}
      />
    </mesh>
  );
};
