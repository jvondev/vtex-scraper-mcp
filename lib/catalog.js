export const BRIDGE_TOOLS = [
  {
    name: "scrape_vtex_catalog",
    actorSlug: "jvon~vtex-scraper",
    standbyToolName: "extract_store_catalog",
    profile: "vtex",
    description: "Extract enterprise VTEX omnichannel catalogs, multi-seller offers, and SKU inventory.",
    inputSchema: {
      "type": "object",
      "properties": {
        "storeUrl": {
          "type": "string",
          "description": "Storefront URL or domain"
        },
        "maxProducts": {
          "type": "integer",
          "default": 25,
          "description": "Maximum products to return"
        }
      },
      "required": [
        "storeUrl"
      ]
    },
    mapArguments: (args) => ({
            storeUrl: String(args.storeUrl),
            maxProducts: Number(args.maxProducts || 25),
            includeVariants: true,
            detectTechStack: true,
        }),
    canUseStandby: (args) => Number(args.maxProducts || 25) <= 100
  }
];

export function filterToolsByProfile() {
  return BRIDGE_TOOLS;
}
