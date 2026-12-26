import { describe, it, expect } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Select, type SelectProps } from "../../../src/SelectNext";

function getDescribedByIds(props: Partial<SelectProps<SelectProps.Option[]>>) {
    const container = renderToStaticMarkup(
        createElement(Select, {
            "label": "Pays",
            "options": [{ "value": "fr", "label": "France" }],
            ...props
        })
    );

    const describedBy = /aria-describedby="([^"]*)"/.exec(container)?.[1];
    const ids = [...container.matchAll(/\sid="([^"]*)"/g)].map(match => match[1]);

    return { "describedByIds": describedBy?.split(" ") ?? [], ids };
}

describe("SelectNext aria-describedby", () => {
    it("is omitted when there is nothing to reference", () => {
        expect(getDescribedByIds({}).describedByIds).toEqual([]);
    });

    it("keeps an aria-describedby passed through nativeSelectProps", () => {
        const { describedByIds } = getDescribedByIds({
            "nativeSelectProps": { "aria-describedby": "external-hint" }
        });

        expect(describedByIds).toEqual(["external-hint"]);
    });

    it("references both the state message and the provided aria-describedby", () => {
        const { describedByIds, ids } = getDescribedByIds({
            "state": "error",
            "stateRelatedMessage": "Champ obligatoire",
            "nativeSelectProps": { "aria-describedby": "external-hint" }
        });

        expect(describedByIds).toHaveLength(2);
        expect(ids).toContain(describedByIds[0]);
        expect(describedByIds[1]).toBe("external-hint");
    });
});
