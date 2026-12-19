(() => {
  // node_modules/@canva/design/lib/esm/sdk/design/version.js
  var LATEST_VERSION = "3.0.0";

  // node_modules/@canva/design/lib/esm/sdk/design/public.js
  var selection = canva_sdk.design.v2.designInteraction.selection;
  var overlay = canva_sdk.design.v2.designInteraction.overlay;
  var addPage = canva_sdk.design.v2.designInteraction.addPage;
  var resizeDesign = canva_sdk.design.v2.designInteraction.resizeDesign;
  var searchResizePreset = canva_sdk.design.v2.designInteraction.searchResizePreset;
  var setCurrentPageBackground = canva_sdk.design.v2.designInteraction.setCurrentPageBackground;
  var requestExport = canva_sdk.design.v2.export.requestExport;
  var ui = canva_sdk.design.v2.dragAndDrop;
  var addElementAtPoint = canva_sdk.design.v2.designInteraction.addElementAtPoint;
  var addElementAtCursor = canva_sdk.design.v2.designInteraction.addElementAtCursor;
  var addAudioTrack = canva_sdk.design.v2.designInteraction.addAudioTrack;
  var getCurrentPageContext = canva_sdk.design.v2.designInteraction.getCurrentPageContext;
  var initAppElement = canva_sdk.design.v2.designInteraction.initAppElement;
  var getDesignToken = canva_sdk.design.v2.designInteraction.getDesignToken;
  var getDesignMetadata = canva_sdk.design.v2.designInteraction.getDesignMetadata;
  var getCurrentPageMetadata = canva_sdk.design.v2.designInteraction.getCurrentPageMetadata;
  var getDesignTemplateMetadata = canva_sdk.design.v2.templates.getDesignTemplateMetadata;
  var createRichtextRange = canva_sdk.design.v2.designInteraction.createRichtextRange;
  var editContent = canva_sdk.design.v2.designInteraction.editContent;
  var openDesign = canva_sdk.design.v2.designInteraction.openDesign;
  var publish = canva_sdk.design.v2.designInteraction.publish;
  var bulkCreate = canva_sdk.design.v2.designInteraction.bulkCreate;
  var getDesignColors = canva_sdk.design.v2.designInteraction.getDesignColors;
  var getBrandKitColors = canva_sdk.design.v2.designInteraction.getBrandKitColors;
  var autofillDesign = canva_sdk.design.v2.autofill.autofillDesign;
  var requestDataFieldMatching = canva_sdk.design.v2.autofill.requestDataFieldMatching;
  var setDataFieldLabelVisibility = canva_sdk.design.v2.autofill.setDataFieldLabelVisibility;
  var requestApplyPublicTemplate = canva_sdk.design.v2.templates.requestApplyPublicTemplate;
  var requestBrandTemplates = canva_sdk.design.v2.templates.requestBrandTemplates;
  var getBrandTemplateMetadata = canva_sdk.design.v2.templates.getBrandTemplateMetadata;
  var applyTemplate = canva_sdk.design.v2.templates.applyTemplate;

  // node_modules/@canva/design/lib/esm/sdk/design/index.js
  window.__canva__?.sdkRegistration?.registerPackageVersion("design", LATEST_VERSION, "ga");

  // node_modules/@canva/asset/lib/esm/sdk/asset/version.js
  var LATEST_VERSION2 = "2.4.0";

  // node_modules/@canva/asset/lib/esm/sdk/asset/public.js
  var upload = canva_sdk.asset.v2.content.upload;
  var getTemporaryUrl = canva_sdk.asset.v2.content.getTemporaryUrl;
  var findFonts = canva_sdk.asset.v2.content.findFonts;
  var searchFonts = canva_sdk.asset.v2.content.searchFonts;
  var requestFontSelection = canva_sdk.asset.v2.content.requestFontSelection;
  var openColorSelector = canva_sdk.asset.v2.content.openColorSelector;

  // node_modules/@canva/asset/lib/esm/sdk/asset/index.js
  window.__canva__?.sdkRegistration?.registerPackageVersion("asset", LATEST_VERSION2, "ga");

  // node_modules/@canva/user/lib/esm/sdk/user/version.js
  var LATEST_VERSION3 = "2.3.0";

  // node_modules/@canva/user/lib/esm/sdk/user/public.js
  var auth = canva_sdk.user.v2.authentication;
  var monetization = canva_sdk.user.v2.monetization;
  var OauthError = canva_sdk.user.v2.OauthError;

  // node_modules/@canva/user/lib/esm/sdk/user/index.js
  window.__canva__?.sdkRegistration?.registerPackageVersion("user", LATEST_VERSION3, "ga");

  // src/index.js
  var results = [];
  function render() {
    document.body.innerHTML = '<div style="font-family:monospace;font-size:15px;padding:12px;color:#111;background:#fff"><b>SAFARI SDK SCOPE TEST</b><br/>' + results.map((r) => r.replace(/</g, "&lt;")).join("<br/>") + "</div>";
    document.title = "SDKTEST:" + results.join(" | ").slice(0, 180);
  }
  async function run(name, fn) {
    try {
      const out = await fn();
      const s = typeof out === "string" ? out : JSON.stringify(out);
      results.push(name + " => OK " + String(s).slice(0, 160));
    } catch (e) {
      results.push(name + " => ERR " + String(e && e.message || e).slice(0, 200));
    }
    render();
  }
  (async () => {
    render();
    await run("getCurrentPageContext", () => getCurrentPageContext());
    await run("getDesignMetadata", () => getDesignMetadata());
    await run("getCanvaUserToken", async () => {
      const t = await auth.getCanvaUserToken();
      return "token_len=" + (t ? String(t).length : 0);
    });
    await run(
      "addElementAtPoint(text)",
      () => addElementAtPoint({
        type: "text",
        children: ["UJI SDK SAFARI"],
        top: 50,
        left: 50,
        width: 400
      })
    );
    await run(
      "setCurrentPageBackground",
      () => setCurrentPageBackground({ color: "#ff0000" })
    );
    await run(
      "upload(image)",
      () => upload({
        type: "image",
        url: "https://cdn.jsdelivr.net/gh/AgusSafari007/canva-sdk-test@main/test.png",
        mimeType: "image/png",
        thumbnailUrl: "https://cdn.jsdelivr.net/gh/AgusSafari007/canva-sdk-test@main/test.png"
      })
    );
    results.push("SELESAI");
    render();
  })();
})();
