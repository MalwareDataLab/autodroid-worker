import { describe, expect, it } from "vitest";

// Target import
import { buildProcessorCommandArguments } from "./buildProcessorCommandArguments.util";

const parameters = [
  { name: "epochs", type: "INTEGER" },
  { name: "use_gpu", type: "FLAG" },
  { name: "save_models", type: "FLAG" },
  { name: "classifier", type: "MULTI_SELECT" },
  { name: "model_type", type: "SELECT" },
  { name: "shuffle", type: "BOOLEAN" },
];

describe("Util: buildProcessorCommandArguments", () => {
  it("should pass each value after its argument, split multi-select values into separate values and pass only enabled flags", () => {
    const commandArguments = buildProcessorCommandArguments({
      values: [
        { key: "input", value: "/input/data.csv" },
        { key: "output", value: "/output" },
        { key: "epochs", value: "50" },
        { key: "use_gpu", value: "true" },
        { key: "save_models", value: "false" },
        { key: "classifier", value: "RandomForest,KNN,DecisionTree" },
        { key: "model_type", value: "adversarial" },
        { key: "shuffle", value: "false" },
      ],
      parameters,
    });

    expect(commandArguments).toEqual([
      "--input",
      "/input/data.csv",
      "--output",
      "/output",
      "--epochs",
      "50",
      "--use_gpu",
      "--classifier",
      "RandomForest",
      "KNN",
      "DecisionTree",
      "--model_type",
      "adversarial",
      "--shuffle",
      "false",
    ]);
  });

  it("should pass a single multi-select option as one value", () => {
    expect(
      buildProcessorCommandArguments({
        values: [{ key: "classifier", value: "KNN" }],
        parameters,
      }),
    ).toEqual(["--classifier", "KNN"]);
  });

  it("should return no arguments when no value is given", () => {
    expect(buildProcessorCommandArguments({ values: [], parameters })).toEqual(
      [],
    );
  });

  it("should pass a value whose parameter is not declared after its argument as given", () => {
    expect(
      buildProcessorCommandArguments({
        values: [{ key: "legacy", value: "a,b" }],
        parameters: [],
      }),
    ).toEqual(["--legacy", "a,b"]);
  });

  it("should join a value that starts with a dash to its argument, so the processor never reads it as another option", () => {
    expect(
      buildProcessorCommandArguments({
        values: [
          { key: "rate", value: "-1e-7" },
          { key: "label_column", value: "-1" },
          { key: "epochs", value: "5" },
        ],
        parameters: [
          { name: "rate", type: "FLOAT" },
          { name: "label_column", type: "INTEGER" },
          { name: "epochs", type: "INTEGER" },
        ],
      }),
    ).toEqual(["--rate=-1e-7", "--label_column=-1", "--epochs", "5"]);
  });

  it.for([
    { value: "true", expected: ["--save_data", "True"] },
    { value: "false", expected: ["--save_data="] },
  ])(
    "should send the text the processor declares for a $value BOOLEAN, joining an empty text to its argument so the argument keeps an empty value",
    ({ value, expected }) => {
      expect(
        buildProcessorCommandArguments({
          values: [{ key: "save_data", value }],
          parameters: [
            {
              name: "save_data",
              type: "BOOLEAN",
              true_value: "True",
              false_value: "",
            },
          ],
        }),
      ).toEqual(expected);
    },
  );

  it.for([
    { value: "true", expected: ["--shuffle", "true"] },
    { value: "false", expected: ["--shuffle", "false"] },
  ])(
    "should send $value for a BOOLEAN that declares no text of its own",
    ({ value, expected }) => {
      expect(
        buildProcessorCommandArguments({
          values: [{ key: "shuffle", value }],
          parameters: [
            {
              name: "shuffle",
              type: "BOOLEAN",
              true_value: null,
              false_value: null,
            },
          ],
        }),
      ).toEqual(expected);
    },
  );

  it.for(["RF,--epochs=999", "-x", "RF,,KNN"])(
    "should refuse the multi-select value %j, so no item becomes an option of its own or an empty value",
    value => {
      expect(() =>
        buildProcessorCommandArguments({
          values: [{ key: "classifier", value }],
          parameters,
        }),
      ).toThrowError("Invalid value for parameter classifier.");
    },
  );

  it.for([
    {
      type: "INTEGER_LIST",
      value: "512,256,256",
      expected: ["--sizes", "512", "256", "256"],
    },
    {
      type: "FLOAT_LIST",
      value: "-0.5,1e-3,-.25",
      expected: ["--sizes", "-0.5", "1e-3", "-.25"],
    },
    {
      type: "STRING_LIST",
      value: "accuracy,f1,accuracy",
      expected: ["--sizes", "accuracy", "f1", "accuracy"],
    },
  ])(
    "should pass each item of a $type value as its own value, in order and with repeats",
    ({ type, value, expected }) => {
      expect(
        buildProcessorCommandArguments({
          values: [{ key: "sizes", value }],
          parameters: [{ name: "sizes", type }],
        }),
      ).toEqual(expected);
    },
  );

  it.for([
    { type: "FLOAT_LIST", value: "-1e-5,2" },
    { type: "STRING_LIST", value: "accuracy,-f1" },
    { type: "INTEGER_LIST", value: "512,,256" },
  ])(
    "should refuse the $type value $value, so no item becomes an option the processor cannot read",
    ({ type, value }) => {
      expect(() =>
        buildProcessorCommandArguments({
          values: [{ key: "sizes", value }],
          parameters: [{ name: "sizes", type }],
        }),
      ).toThrowError("Invalid value for parameter sizes.");
    },
  );

  it.for([
    {
      value: "false,true,true",
      expected: ["--attention_mode", "", "True", "True"],
    },
    { value: "true", expected: ["--attention_mode", "True"] },
  ])(
    "should send the declared text of each BOOLEAN_LIST item $value as its own value, an empty text included",
    ({ value, expected }) => {
      expect(
        buildProcessorCommandArguments({
          values: [{ key: "attention_mode", value }],
          parameters: [
            {
              name: "attention_mode",
              type: "BOOLEAN_LIST",
              true_value: "True",
              false_value: "",
            },
          ],
        }),
      ).toEqual(expected);
    },
  );

  it("should send true and false for BOOLEAN_LIST items when the parameter declares no text of its own", () => {
    expect(
      buildProcessorCommandArguments({
        values: [{ key: "attention_mode", value: "true,false" }],
        parameters: [{ name: "attention_mode", type: "BOOLEAN_LIST" }],
      }),
    ).toEqual(["--attention_mode", "true", "false"]);
  });

  it.for([
    {
      parameter: { type: "MULTI_SELECT" },
      value: "RandomForest,KNN",
      expected: ["--sizes", "RandomForest,KNN"],
    },
    {
      parameter: { type: "INTEGER_LIST" },
      value: "512,256",
      expected: ["--sizes", "512,256"],
    },
    {
      parameter: { type: "FLOAT_LIST" },
      value: "-1e-5,2",
      expected: ["--sizes=-1e-5,2"],
    },
    {
      parameter: { type: "STRING_LIST" },
      value: "1:256,2:256",
      expected: ["--sizes", "1:256,2:256"],
    },
    {
      parameter: { type: "BOOLEAN_LIST", true_value: "on" },
      value: "false,true",
      expected: ["--sizes", "false,on"],
    },
    {
      parameter: { type: "BOOLEAN_LIST", false_value: "" },
      value: "false",
      expected: ["--sizes="],
    },
  ])(
    "should pass all items of the comma-joined $parameter.type value $value as one value",
    ({ parameter, value, expected }) => {
      expect(
        buildProcessorCommandArguments({
          values: [{ key: "sizes", value }],
          parameters: [{ name: "sizes", is_comma_joined: true, ...parameter }],
        }),
      ).toEqual(expected);
    },
  );

  it.for(["512,,256", ",512"])(
    "should refuse the comma-joined value %j, so the processor never receives an empty item",
    value => {
      expect(() =>
        buildProcessorCommandArguments({
          values: [{ key: "sizes", value }],
          parameters: [
            { name: "sizes", type: "INTEGER_LIST", is_comma_joined: true },
          ],
        }),
      ).toThrowError("Invalid value for parameter sizes.");
    },
  );
});
