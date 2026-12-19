import {
  getCurrentPageContext,
  getDesignMetadata,
  addElementAtPoint,
  setCurrentPageBackground,
} from "@canva/design";
import { upload } from "@canva/asset";
import { auth } from "@canva/user";

const results = [];
function render() {
  document.body.innerHTML =
    '<div style="font-family:monospace;font-size:15px;padding:12px;color:#111;background:#fff">' +
    "<b>SAFARI SDK SCOPE TEST</b><br/>" +
    results.map((r) => r.replace(/</g, "&lt;")).join("<br/>") +
    "</div>";
  document.title = "SDKTEST:" + results.join(" | ").slice(0, 180);
}
async function run(name, fn) {
  try {
    const out = await fn();
    const s = typeof out === "string" ? out : JSON.stringify(out);
    results.push(name + " => OK " + String(s).slice(0, 160));
  } catch (e) {
    results.push(name + " => ERR " + String((e && e.message) || e).slice(0, 200));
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
  await run("addElementAtPoint(text)", () =>
    addElementAtPoint({
      type: "text",
      children: ["UJI SDK SAFARI"],
      top: 50,
      left: 50,
      width: 400,
    })
  );
  await run("setCurrentPageBackground", () =>
    setCurrentPageBackground({ color: "#ff0000" })
  );
  await run("upload(image)", () =>
    upload({
      type: "image",
      url: "https://cdn.jsdelivr.net/gh/AgusSafari007/canva-sdk-test@main/test.png",
      mimeType: "image/png",
      thumbnailUrl:
        "https://cdn.jsdelivr.net/gh/AgusSafari007/canva-sdk-test@main/test.png",
    })
  );
  results.push("SELESAI");
  render();
})();
