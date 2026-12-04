type ProcessorArgumentValue = { key: string; value: string };

type ProcessorParameterDeclaration = {
  name: string;
  type: string;
  true_value?: string | null;
  false_value?: string | null;
  is_comma_joined?: boolean | null;
};

const MULTI_SELECT_VALUE_SEPARATOR = ",";

const VALUE_LIST_PARAMETER_TYPES = [
  "MULTI_SELECT",
  "INTEGER_LIST",
  "FLOAT_LIST",
  "STRING_LIST",
  "BOOLEAN_LIST",
];

const NEGATIVE_NUMBER_ARGUMENT_PATTERN = /^-(\d+|\d*\.\d+)$/;

const isSeparateValueReadable = (text: string) =>
  !text.startsWith("-") || NEGATIVE_NUMBER_ARGUMENT_PATTERN.test(text);

const toArgumentWithValue = (argument: string, value: string) =>
  value === "" || value.startsWith("-")
    ? [`${argument}=${value}`]
    : [argument, value];

const toDeclaredBooleanText = (
  parameter: ProcessorParameterDeclaration,
  value: string,
) =>
  value === "true"
    ? (parameter.true_value ?? "true")
    : (parameter.false_value ?? "false");

const buildProcessorCommandArguments = ({
  values,
  parameters,
}: {
  values: ProcessorArgumentValue[];
  parameters: ProcessorParameterDeclaration[];
}): string[] =>
  values.flatMap(({ key, value }) => {
    const argument = `--${key}`;
    const parameter = parameters.find(declared => declared.name === key);

    if (parameter?.type === "FLAG") return value === "true" ? [argument] : [];

    if (parameter?.type === "BOOLEAN")
      return toArgumentWithValue(
        argument,
        toDeclaredBooleanText(parameter, value),
      );

    if (parameter && VALUE_LIST_PARAMETER_TYPES.includes(parameter.type)) {
      const items = value.split(MULTI_SELECT_VALUE_SEPARATOR);

      if (items.includes(""))
        throw new Error(`Invalid value for parameter ${key}.`);

      const texts =
        parameter.type === "BOOLEAN_LIST"
          ? items.map(item => toDeclaredBooleanText(parameter, item))
          : items;

      if (parameter.is_comma_joined)
        return toArgumentWithValue(
          argument,
          texts.join(MULTI_SELECT_VALUE_SEPARATOR),
        );

      if (!texts.every(isSeparateValueReadable))
        throw new Error(`Invalid value for parameter ${key}.`);

      return [argument, ...texts];
    }

    return toArgumentWithValue(argument, value);
  });

export { buildProcessorCommandArguments };
