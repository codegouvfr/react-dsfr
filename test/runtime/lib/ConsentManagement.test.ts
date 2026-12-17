import { describe, it, expect } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createConsentManagement } from "../../../src/consentManagement/ConsentBannerAndConsentManagement/ConsentManagement";

describe("ConsentManagement aria-labelledby", () => {
    it("renders description id when description is provided and omits missing id when absent", () => {
        const { ConsentManagement } = createConsentManagement({
            "personalDataPolicyLinkProps": undefined,
            "finalityDescription": {
                "analytics": {
                    "title": "Analytics",
                    "description": "Audience measurement"
                },
                "ads": {
                    "title": "Advertising"
                }
            },
            "useFinalityConsent": () => ({
                "analytics": true,
                "ads": false,
                "isFullConsent": false
            }),
            "processConsentChanges": async () => Promise.resolve(),
            "finalities": ["analytics", "ads"]
        });

        const html = renderToStaticMarkup(createElement(ConsentManagement));
        const ids = new Set([...html.matchAll(/\sid="([^"]*)"/g)].map(match => match[1]));
        const labelledByValues = [...html.matchAll(/aria-labelledby="([^"]*)"/g)].map(match =>
            match[1].split(" ").filter(Boolean)
        );

        expect(labelledByValues.length).toBeGreaterThanOrEqual(2);

        labelledByValues.forEach(referencedIds => {
            referencedIds.forEach(id => expect(ids.has(id)).toBe(true));
        });

        expect(
            labelledByValues.some(referencedIds => referencedIds.some(id => id.endsWith("-desc")))
        ).toBe(true);
        expect(labelledByValues.some(referencedIds => referencedIds.length === 1)).toBe(true);
    });
});
