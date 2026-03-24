module.exports = function(api) {
  api.cache(true);
  return {
    "presets": ["module:metro-react-native-babel-preset"],
    "plugins": [
      [
        "module-resolver",
        {
          "root": ["./src"],
          "extensions": [
            ".ios.ts",
            ".android.ts",
            ".ts",
            ".ios.tsx",
            ".android.tsx",
            ".jsx",
            ".js",
            ".json",
            ".svg"
          ],
          "alias": {
            "@navigation": "./src/navigation",
            "@components": "./src/components",
            "@assets": "./src/assets",
            "@context": "./src/context",
            "@screens": "./src/screens",
            "@api": "./src/api",
            "@translations": "./src/translations",
            "@utils": "./src/utils",
            "@config": "./src/config",
          }
        }
      ],
      "react-native-reanimated/plugin",
    ]
  };
};
