import { describe, it, expect } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Range, type RangeProps } from "../../../src/Range";

function getInputs(props: Partial<RangeProps>) {
    const container = renderToStaticMarkup(
        createElement(Range, { "label": "Volume", "min": 0, "max": 100, ...props } as RangeProps)
    );

    return [...container.matchAll(/<input[^>]*>/g)].map(([input]) => ({
        "name": / name="([^"]*)"/.exec(input)?.[1],
        "describedByIds": / aria-describedby="([^"]*)"/.exec(input)?.[1].split(" ")
    }));
}

describe("Range nativeInputProps", () => {
    it("uses the id as name by default", () => {
        expect(getInputs({ "id": "volume" })).toEqual([
            { "name": "volume", "describedByIds": ["volume-messages"] }
        ]);
    });

    it("keeps the name and the aria-describedby", () => {
        const inputs = getInputs({
            "id": "volume",
            "nativeInputProps": { "name": "level", "aria-describedby": "external-hint" }
        });

        expect(inputs).toEqual([
            { "name": "level", "describedByIds": ["volume-messages", "external-hint"] }
        ]);
    });

    it("keeps the name of both inputs of a double range", () => {
        const inputs = getInputs({
            "id": "price",
            "double": true,
            "nativeInputProps": [{ "name": "min-price" }, { "name": "max-price" }]
        });

        expect(inputs.map(({ name }) => name)).toEqual(["min-price", "max-price"]);
    });
});
