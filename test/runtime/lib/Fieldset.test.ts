import { describe, it, expect } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Checkbox, type CheckboxProps } from "../../../src/Checkbox";
import { RadioButtons, type RadioButtonsProps } from "../../../src/RadioButtons";

function getIds(container: string) {
    return {
        "inputIds": [...container.matchAll(/<input[^>]* id="([^"]*)"/g)].map(match => match[1]),
        "labelTargets": [...container.matchAll(/<label[^>]* for="([^"]*)"/g)].map(match => match[1])
    };
}

const options: CheckboxProps["options"] & RadioButtonsProps["options"] = [
    { "label": "Oui", "nativeInputProps": { "id": "answer-yes", "value": "yes" } },
    { "label": "Non", "nativeInputProps": { "value": "no" } }
];

describe("Fieldset options labels", () => {
    it("target the inputs of a Checkbox, with or without explicit id", () => {
        const { inputIds, labelTargets } = getIds(
            renderToStaticMarkup(createElement(Checkbox, { "legend": "Question", options }))
        );

        expect(inputIds[0]).toBe("answer-yes");
        expect(labelTargets).toEqual(inputIds);
    });

    it("target the inputs of RadioButtons, with or without explicit id", () => {
        const { inputIds, labelTargets } = getIds(
            renderToStaticMarkup(createElement(RadioButtons, { "legend": "Question", options }))
        );

        expect(inputIds[0]).toBe("answer-yes");
        expect(labelTargets).toEqual(inputIds);
    });
});
