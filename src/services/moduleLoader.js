// services/moduleLoader.js
export async function loadAgileModule(moduleId, retryCount = 3) {
  try {
    // Implement retry mechanism with exponential backoff
    const moduleData = await fetchWithRetry(
      `/api/modules/${moduleId}`,
      retryCount
    );
    
    // Validate data structure before processing
    if (!validateModuleSchema(moduleData)) {
      throw new Error('Invalid module data structure');
    }
    
    return await create3DModule(moduleData);
  } catch (error) {
    console.error('Module loading failed:', error);
    throw new EnhancedError(error, { moduleId, retryCount });
  }
}