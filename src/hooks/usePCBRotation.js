// hooks/usePCBRotation.js
import { useRef, useCallback } from 'react';
import { useThree } from '@react-three/fiber';

export function usePCBRotation() {
  const { scene } = useThree();
  const selectedRef = useRef();

  const selectComponent = useCallback((componentId) => {
    // Find component in scene by name or custom property
    selectedRef.current = scene.getObjectByName(componentId);
    
    if (!selectedRef.current) {
      console.error('PCB Component not found:', componentId);
      return false;
    }
    
    // Ensure component has proper pivot point
    if (selectedRef.current.geometry) {
      selectedRef.current.geometry.center(); // Center the geometry
    }
    
    return true;
  }, [scene]);

  const rotateComponent = useCallback((axis, radians) => {
    if (!selectedRef.current) {
      console.error('No component selected for rotation');
      return false;
    }

    // Use quaternion for precise local axis rotation
    const quaternion = new THREE.Quaternion();
    quaternion.setFromAxisAngle(axis.normalize(), radians);
    
    // Apply rotation relative to current orientation
    selectedRef.current.quaternion.multiplyQuaternions(
      quaternion,
      selectedRef.current.quaternion
    );

    return true;
  }, []);

  return { selectComponent, rotateComponent };
}