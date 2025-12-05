import { Color, Mesh, MeshStandardMaterial, RepeatWrapping, SRGBColorSpace, Uniform } from "three";
import { GLTFExporter } from "three/examples/jsm/exporters/GLTFExporter.js";
import CustomShaderMaterial from "three-custom-shader-material";
import vertexShader from "../shaders/vertex.glsl";
import fragmentShader from "../shaders/fragment.glsl";
import { useTexture } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import { button, useControls } from "leva";
import { getTextureAsDataUrl, useShaderBaker } from "three-shader-baker/react";

export const ExportMesh = () => {
  const gl = useThree((state) => state.gl);
  const map = useTexture("/oak.jpg", (tex) => {
    tex.colorSpace = SRGBColorSpace;
    tex.wrapS = tex.wrapT = RepeatWrapping;
    tex.anisotropy = gl.capabilities.getMaxAnisotropy();
  });
  const meshRef = useRef<Mesh>(null);
  const { bake } = useShaderBaker();
  const uniforms = useMemo(() => {
    return {
      uSideColor: new Uniform(new Color(1, 0, 0)),
      uScale: new Uniform(0.5),
      uThreshold: new Uniform(0),
    };
  }, []);

  useControls({
    secondColor: {
      value: "#f5c795",
      onChange: (value) => {
        uniforms.uSideColor.value = new Color(value);
      },
    },
    scale: {
      value: 0.2,
      min: 0.1,
      max: 0.5,
      step: 0.1,
      onChange: (value) => {
        uniforms.uScale.value = value;
      },
    },
    threshold: {
      value: 0,
      min: -2,
      max: 2,
      step: 0.01,
      onChange: (value) => {
        uniforms.uThreshold.value = value;
      },
    },
    "export mesh": button(() => {
      if (!meshRef.current) {
        console.error("Mesh ref is not available");
        return;
      }

      const exporter = new GLTFExporter();
      exporter.parse(
        meshRef.current,
        (result) => {
          if (result instanceof ArrayBuffer) {
            const blob = new Blob([result], { type: "application/octet-stream" });
            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            link.download = "mesh.glb";
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(url);
            console.log("Mesh exported successfully as GLB");
          } else {
            console.error("Export failed: Expected binary format but got JSON");
          }
        },
        (error) => {
          console.error("Error exporting mesh:", error);
        },
        { binary: true }
      );
    }),
    "bake texture": button(() => {
      if (!meshRef.current) {
        console.error("Mesh ref is not available");
        return;
      }
      const fbos = bake();
      const targetFbo = fbos[meshRef.current.uuid];

      // Your resulting texture
      const dataUrl = getTextureAsDataUrl(gl, targetFbo);

      // Download the baked texture
      const link = document.createElement("a");
      link.href = dataUrl;
      link.download = "baked-texture.png";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      console.log("Baked texture downloaded successfully");
    }),
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[2, 128, 128]} />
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
