import "@react-three/fiber";

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      group: any;
      mesh: any;
      pointLight: any;
      icosahedronGeometry: any;
      meshStandardMaterial: any;
      bufferGeometry: any;
      lineBasicMaterial: any;
      line: any;
      sphereGeometry: any;
      meshBasicMaterial: any;
      ambientLight : any;
      directionalLight : any;
      bufferAttribute : any
    }
  }
}