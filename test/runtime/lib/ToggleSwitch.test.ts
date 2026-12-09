import { describe, it, expect } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { JSDOM } from "jsdom";
import { ToggleSwitch, type ToggleSwitchProps } from "../../../src/ToggleSwitch";

function renderToggleSwitch(helperText?: ToggleSwitchProps.Common["helperText"]) {
    return JSDOM.fragment(
        renderToStaticMarkup(
            createElement(ToggleSwitch, {
                "label": "Notifications",
                "inputTitle": "Notifications",
                helperText
            })
        )
    );
}

describe("ToggleSwitch aria-describedby", () => {
    it.each([undefined, ""])("omits the description reference for %j", helperText => {
        const container = renderToggleSwitch(helperText);

        expect(container.querySelector("input")?.hasAttribute("aria-describedby")).toBe(false);
    });

    it.each(["Receive updates for this account", 0])(
        "references the rendered helper text %j",
        helperText => {
            const container = renderToggleSwitch(helperText);
            const hintId = container.querySelector("input")?.getAttribute("aria-describedby");

            expect(container.getElementById(hintId ?? "")?.textContent).toBe(String(helperText));
        }
    );
});
