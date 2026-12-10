import { describe, it, expect } from "vitest";
import { createElement, Fragment, type ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { ToggleSwitch } from "../../../src/ToggleSwitch";

const props = { "id": "notifications", "label": "Notifications", "inputTitle": "Notifications" };

function renderToggle(helperText: ReactNode) {
    return renderToStaticMarkup(createElement(ToggleSwitch, { ...props, helperText }));
}

describe("ToggleSwitch aria-describedby", () => {
    it("omits the description when helperText is omitted", () => {
        const markup = renderToStaticMarkup(createElement(ToggleSwitch, props));

        expect(markup).not.toContain("aria-describedby=");
        expect(markup).not.toContain('id="notifications-hint-text"');
    });

    it.each([null, false, "", 0, -0, NaN])(
        "omits the description for helperText %s",
        helperText => {
            const markup = renderToggle(helperText);

            expect(markup).not.toContain("aria-describedby=");
            expect(markup).not.toContain('id="notifications-hint-text"');
        }
    );

    it("references the rendered helper text", () => {
        const markup = renderToggle("Changes take effect immediately.");

        expect(markup).toContain('aria-describedby="notifications-hint-text"');
        expect(markup).toMatch(
            /<p\b[^>]*id="notifications-hint-text">Changes take effect immediately\.<\/p>/
        );
    });

    it("keeps the description for React nodes, including an empty fragment", () => {
        const markup = renderToggle(
            createElement(Fragment, null, "Read ", createElement("strong", null, "this"))
        );
        const emptyMarkup = renderToggle(createElement(Fragment));

        expect(markup).toContain('aria-describedby="notifications-hint-text"');
        expect(markup).toMatch(
            /<p\b[^>]*id="notifications-hint-text">Read <strong>this<\/strong><\/p>/
        );
        expect(emptyMarkup).toContain('aria-describedby="notifications-hint-text"');
        expect(emptyMarkup).toMatch(/<p\b[^>]*id="notifications-hint-text"><\/p>/);
    });
});
