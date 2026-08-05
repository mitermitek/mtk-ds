import StyleDictionary from 'style-dictionary';

const config = {
  source: [
    'base/**/*.json',
    'overrides/**/*.json',
  ],
  platforms: {
    css: {
      transformGroup: 'css',
      buildPath: '../projects/mtk-lib/src/styles/',
      files: [
        {
          destination: 'tokens.css',
          format: 'css/variables',
          options: {
            selector: ':root',
          },
        },
      ],
    },
  },
};

const sd = new StyleDictionary(config);
await sd.buildAllPlatforms();
