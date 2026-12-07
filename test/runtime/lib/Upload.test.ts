import { describe, it, expect } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Upload, type UploadProps } from "../../../src/Upload";

function getDescribedByIds(props: UploadProps) {
    const container = renderToStaticMarkup(createElement(Upload, props));

    const describedBy = /aria-describedby="([^"]*)"/.exec(container)?.[1];
    const ids = [...container.matchAll(/\sid="([^"]*)"/g)].map(match => match[1]);

    return { "describedByIds": describedBy?.split(" ").filter(Boolean) ?? [], ids };
}

describe("Upload aria-describedby", () => {
    it("does not reference a missing message when state is default", () => {
        const { describedByIds, ids } = getDescribedByIds({});

        describedByIds.forEach(id => expect(ids).toContain(id));
    });

    it("references the state message when state is error", () => {
        const { describedByIds, ids } = getDescribedByIds({
            "state": "error",
            "stateRelatedMessage": "Format non pris en charge"
        });

        expect(describedByIds).toHaveLength(1);
        expect(ids).toContain(describedByIds[0]);
    });

    it("keeps an aria-describedby passed through nativeInputProps", () => {
        const { describedByIds } = getDescribedByIds({
            "nativeInputProps": { "aria-describedby": "external-hint" }
        });

        expect(describedByIds).toEqual(["external-hint"]);
    });
});
