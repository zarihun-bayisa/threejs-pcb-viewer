// components/PerformanceOptimizedPCB.js
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";

export default function PerformanceOptimizedPCB({ components, selectedId }) {
  const groupRef = useRef();

  // Memoize geometry and materials to prevent recreation
  const { geometries, materials } = useMemo(() => {
    return preloadPCBAssets(components);
  }, [components]);

  useFrame((state, delta) => {
    if (!groupRef.current || !selectedId) return;

    // Only update selected component for performance
    const selectedComponent = groupRef.current.getObjectByName(selectedId);
    if (selectedComponent) {
      selectedComponent.rotation.y += delta * 0.5;
    }
  });

  return (
    <group ref={groupRef}>
      {components.map((component) => (
        <PCBGeometry
          key={component.id}
          geometry={geometries[component.type]}
          material={materials[component.material]}
          position={component.position}
          name={component.id}
        />
      ))}
    </group>
  );
}
