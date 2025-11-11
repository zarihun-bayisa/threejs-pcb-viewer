// utils/diagnostics.js
export class ModuleLoadDiagnostic {
  static async diagnoseFailure(moduleId) {
    const diagnostics = {
      network: await this.checkNetworkConnectivity(),
      auth: await this.checkAuthentication(),
      data: await this.validateModuleData(moduleId),
      memory: this.checkMemoryUsage(),
      threejs: this.checkThreeJSContext(),
    };

    return {
      timestamp: Date.now(),
      moduleId,
      diagnostics,
      recommendations: this.generateRecommendations(diagnostics),
    };
  }

  static generateRecommendations(diagnostics) {
    const recommendations = [];

    if (!diagnostics.network.healthy) {
      recommendations.push("Implement exponential backoff retry mechanism");
    }

    if (diagnostics.memory.usage > 0.8) {
      recommendations.push("Add module unloading and garbage collection");
    }

    return recommendations;
  }
}
