export const Environment = {
    // API Configuration
    HOST: import.meta.env.VITE_API_URL,
    API_VERSION: import.meta.env.VITE_API_VERSION || "/api/",
    UPLOAD_URL: (import.meta.env.VITE_API_URL) + "/api/images/upload",

    // Environment Detection
    ENVIRONMENT: import.meta.env.VITE_ENVIRONMENT || getEnvironmentName(),
    APP_NAME: import.meta.env.VITE_APP_NAME || "ApnaProject",

    // Debug info
    IS_DEVELOPMENT: import.meta.env.DEV,
    IS_PRODUCTION: import.meta.env.PROD,
    IS_LOCAL: getIsLocalEnvironment(),
};

// // Helper function to determine environment name
function getEnvironmentName(): string {
    const mode = import.meta.env.MODE || "development";
    const viteEnv = import.meta.env.VITE_ENVIRONMENT;

    if (viteEnv) return viteEnv;
    if (mode === "development") return "development";
    if (mode === "test") return "test";
    if (mode === "production") return "production";
    if (mode === "devlocal") return "local";
    return "development";
}

// Helper function to check if we're in local environment
function getIsLocalEnvironment(): boolean {
    const apiUrl = import.meta.env.VITE_API_URL;
    return apiUrl.includes("localhost") || import.meta.env.VITE_ENVIRONMENT === "local";
}

// Helper function to get default API URL based on environment
function getDefaultApiUrl(): string {
    const mode = import.meta.env.MODE || "development";

    switch (mode) {
        case "development":
            return "https://apnaproject.bcoder.co.in";
        case "devlocal":
            return "http://localhost:5071";
        case "test":
            return "https://test-api.apnaproject.com";
        case "production":
            return "https://api.apnaproject.com";
        default:
            return "http://localhost:5071";
    }
}
