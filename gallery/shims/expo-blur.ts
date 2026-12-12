// The gallery runs in a browser, where expo-blur's own web implementation (a CSS backdrop filter) is
// what the real components use. Importing it by path skips the package's native module.
export { default as BlurView } from '../../node_modules/expo-blur/build/BlurView.web.js';
