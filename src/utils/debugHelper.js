// utils/debugHelper.js
export const debugModuleLoad = async (moduleId) => {
  console.log("Attempting to load module:", moduleId);
  const res = await fetch(`/api/modules/${moduleId}`);
  if (!res.ok) {
    console.error("Failed to load module:", res.statusText);
  } else {
    const data = await res.json();
    console.log("Loaded Module Data:", data);
  }
};
