// components/DebugOverlay.js
import { useThree } from "@react-three/fiber";

export function DebugOverlay({ selectedComponent }) {
  const { scene } = useThree();

  return (
    <div className="debug-panel">
      <h3>PCB Rotation Debug</h3>
      {selectedComponent && (
        <div>
          <p>Position: {JSON.stringify(selectedComponent.position)}</p>
          <p>Rotation: {JSON.stringify(selectedComponent.rotation)}</p>
          <p>
            World Position:{" "}
            {JSON.stringify(
              selectedComponent.getWorldPosition(new THREE.Vector3())
            )}
          </p>
        </div>
      )}
    </div>
  );
}
