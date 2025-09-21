import axios from 'axios';

const NPM_REGISTRY = 'https://registry.npmjs.org';
const CORS_PROXY = 'https://corsproxy.io/?';

export const fetchPackageInfo = async (packageName) => {
  try {
    const response = await axios.get(
      `${CORS_PROXY}${encodeURIComponent(`${NPM_REGISTRY}/${packageName}/latest`)}`,
      { timeout: 5000 }
    );
    return response.data;
  } catch (error) {
    console.error(`Failed to fetch info for ${packageName}:`, error);
    return null;
  }
};

export const checkOutdatedDependencies = async (dependencies) => {
  const versionInfo = {};
  
  // Fixed: Added check to ensure dependencies is an array
  if (!Array.isArray(dependencies)) {
    console.error('Dependencies must be an array');
    return versionInfo;
  }
  
  const promises = dependencies.map(async (dep) => {
    const info = await fetchPackageInfo(dep.name);
    if (info) {
      const latestVersion = info.version;
      const currentVersion = dep.version;
      
      versionInfo[dep.name] = {
        current: currentVersion,
        latest: latestVersion,
        isOutdated: compareVersions(currentVersion, latestVersion) < 0
      };
    } else {
      versionInfo[dep.name] = {
        current: dep.version,
        latest: dep.version,
        isOutdated: false
      };
    }
  });
  
  await Promise.all(promises);
  return versionInfo;
};

const compareVersions = (v1, v2) => {
  const parts1 = v1.split('.').map(Number);
  const parts2 = v2.split('.').map(Number);
  
  for (let i = 0; i < Math.max(parts1.length, parts2.length); i++) {
    const part1 = parts1[i] || 0;
    const part2 = parts2[i] || 0;
    
    if (part1 < part2) return -1;
    if (part1 > part2) return 1;
  }
  
  return 0;
};