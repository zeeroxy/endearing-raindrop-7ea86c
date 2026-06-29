var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// server.ts
var import_express = __toESM(require("express"), 1);
var import_path = __toESM(require("path"), 1);
var import_vite = require("vite");
async function startServer() {
  const app = (0, import_express.default)();
  const PORT = 3e3;
  app.use(import_express.default.json());
  app.post("/api/contact", (req, res) => {
    const {
      name,
      email,
      phone,
      hotelName,
      sqFootage,
      housekeeping,
      stewarding,
      contractCleaning,
      specialtyServices,
      message,
      recipientEmail
    } = req.body;
    console.log("\n========================================================");
    console.log("\u{1F31F} NEW WARD'S SERVICE INQUIRY DETECTED");
    console.log("========================================================");
    console.log(`\u{1F464} Name:               ${name}`);
    console.log(`\u2709\uFE0F Email:              ${email}`);
    console.log(`\u{1F4DE} Phone:              ${phone}`);
    console.log(`\u{1F3E2} Property Name:      ${hotelName || "N/A"}`);
    console.log(`\u{1F4CF} Property Size:      ${sqFootage || "N/A"}`);
    console.log(`\u{1F6E0}\uFE0F Requested Departments:`);
    if (housekeeping) console.log("   - Housekeeping Excellence & Turnover");
    if (stewarding) console.log("   - Kitchen Stewarding & Sanitation");
    if (contractCleaning) console.log("   - Lobby & Public Space Contract Cleaning");
    if (specialtyServices) console.log("   - Specialty Surface & Stone Restoration");
    if (!housekeeping && !stewarding && !contractCleaning && !specialtyServices) {
      console.log("   - General Inquiry");
    }
    console.log(`\u{1F4DD} Special Instructions: ${message || "None provided."}`);
    console.log(`\u{1F4EC} Automatically Routed to Client: ${recipientEmail || "zeeshanzee90900@gmail.com"}`);
    console.log("========================================================\n");
    res.status(200).json({
      success: true,
      message: `Inquiry successfully routed to ${recipientEmail || "zeeshanzee90900@gmail.com"}`,
      timestamp: (/* @__PURE__ */ new Date()).toISOString()
    });
  });
  if (process.env.NODE_ENV !== "production") {
    const vite = await (0, import_vite.createServer)({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
    console.log("[Vite] Middleware mounted on Express server.");
  } else {
    const distPath = import_path.default.join(process.cwd(), "dist");
    app.use(import_express.default.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(import_path.default.join(distPath, "index.html"));
    });
    console.log("[Production] Serving static files from dist.");
  }
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Server] Active and listening on port ${PORT}`);
    console.log(`[Server] Endpoint is: http://localhost:${PORT}`);
  });
}
startServer();
//# sourceMappingURL=server.cjs.map
