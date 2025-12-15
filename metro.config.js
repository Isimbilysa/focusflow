// Learn more https://docs.expo.dev/guides/customizing-metro
const { getDefaultConfig } = require('expo/metro-config');

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);

// Fix for Windows path issues with node: protocol modules
// These are Node.js built-in modules that shouldn't be bundled
config.resolver = {
  ...config.resolver,
  unstable_enablePackageExports: false, // Disable to avoid node: protocol issues
  sourceExts: [...(config.resolver.sourceExts || []), 'jsx', 'js', 'ts', 'tsx', 'json'],
};

// Ensure proper handling of platforms
config.resolver.platforms = ['ios', 'android', 'native', 'web'];

module.exports = config;

