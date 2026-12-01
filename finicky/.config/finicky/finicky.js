// Documentation: https://github.com/johnste/finicky
const personal = { name: "Google Chrome", profile: "Øyvind" }; // oyvind.auk@gmail.com
const work = { name: "Google Chrome", profile: "Flowcase" }; // oyvind@flowcase.com

export default {
  defaultBrowser: work,
  handlers: [
    {
      // Personal sites
      match: [
        "github.com/aukoyy",
        "github.com/aukoyy/*",
        "x.com/*",
        "*.x.com/*",
        "youtube.com/*",
        "*.youtube.com/*",
        "youtu.be/*",
        "wolt.com/*",
        "*.wolt.com/*",
        "rylon.dev/*",
        "bulder.no/*",
        "*.bulder.no/*",
        "ask.webtopsolutions.com/*",
        "sunsama.com/*",
        "*.sunsama.com/*",
        "*.meetup.com/*",
        "*.bulder.com/*",
        "linkedin.com/*",
        "*.linkedin.com/*",
        "lnkd.in/*",
        "finn.no/*",
        "*.finn.no/*",
      ],
      browser: personal,
    },
    {
      // Work sites (all GitHub except github.com/aukoyy, matched above)
      match: [
        "github.com",
        "github.com/*",
        "aws.amazon.com/*",
        "*.aws.amazon.com/*",
        "*.awsapps.com/*",
        "*.amazonaws.com/*",
        "shortcut.com/*",
        "*.shortcut.com/*",
        "flowcase.com/*",
        "*.flowcase.com/*",
        "tripletex.no/*",
        "*.tripletex.no/*",
      ],
      browser: work,
    },
  ],
};
