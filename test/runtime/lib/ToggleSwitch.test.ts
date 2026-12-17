import { describe, it, expect } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { ToggleSwitch, type ToggleSwitchProps } from "../../../src/ToggleSwitch";

function getDescribedByIds(props: ToggleSwitchProps) {
    const container = renderToStaticMarkup(createElement(ToggleSwitch, props));

    const describedBy = /aria-describedby="([^"]*)"/.exec(container)?.[1];
    const ids = [...container.matchAll(/\sid="([^"]*)"/g)].map(match => match[1]);

    return { "describedByIds": describedBy?.split(" ").filter(Boolean) ?? [], ids };
}

describe("ToggleSwitch aria-describedby", () => {
    it("does not reference a missing hint when helperText is omitted", () => {
        const { describedByIds, ids } = getDescribedByIds({
            "label": "Notifications",
            "inputTitle": "Notifications"
        });

        expect(describedByIds).toEqual([]);
        describedByIds.forEach(id => expect(ids).toContain(id));
    });

    it("does not reference a missing hint when helperText is empty", () => {
        const { describedByIds, ids } = getDescribedByIds({
            "label": "Notifications",
            "helperText": "",
            "inputTitle": "Notifications"
        });

        expect(describedByIds).toEqual([]);
        describedByIds.forEach(id => expect(ids).toContain(id));
    });

    it("references the hint element when helperText is provided", () => {
        const { describedByIds, ids } = getDescribedByIds({
            "label": "Notifications",
            "helperText": "Activez pour recevoir les alertes",
            "inputTitle": "Notifications"
        });

        expect(describedByIds).toHaveLength(1);
        expect(ids).toContain(describedByIds[0]);
    });
});
