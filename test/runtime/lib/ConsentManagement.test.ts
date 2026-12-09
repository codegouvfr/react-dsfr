import { describe, it, expect } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { JSDOM } from "jsdom";
import { createConsentManagement } from "../../../src/consentManagement/ConsentBannerAndConsentManagement/ConsentManagement";

describe("ConsentManagement service group labelling", () => {
    it.each([
        {
            "description": "Measures visits",
            "expectedLabels": ["Analytics", "Measures visits"]
        },
        {
            "description": undefined,
            "expectedLabels": ["Analytics"]
        }
    ])(
        "resolves the group label with description $description",
        ({ description, expectedLabels }) => {
            const { ConsentManagement } = createConsentManagement({
                "finalityDescription": { "analytics": { "title": "Analytics", description } },
                "finalities": ["analytics"],
                "personalDataPolicyLinkProps": undefined,
                "useFinalityConsent": () => undefined,
                "processConsentChanges": () => Promise.resolve()
            });

            const document = JSDOM.fragment(renderToStaticMarkup(createElement(ConsentManagement)));
            const fieldset = Array.from(document.querySelectorAll("fieldset")).find(
                element => element.querySelector("legend")?.textContent === "Analytics"
            );
            const labelIds = fieldset?.getAttribute("aria-labelledby")?.split(" ");
            const labels = labelIds?.map(id => document.getElementById(id)?.textContent);

            expect(labels).toEqual(expectedLabels);
        }
    );
});
