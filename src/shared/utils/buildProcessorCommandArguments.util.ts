type ProcessorArgumentValue = { key: string; value: string };

type ProcessorParameterDeclaration = {
  name: string;
  type: string;
  true_value?: string | null;
  false_value?: string | null;
};

const MULTI_SELECT_VALUE_SEPARATOR = ",";

const VALUE_LIST_PARAMETER_TYPES = [
  "MULTI_SELECT",
  "INTEGER_LIST",
  "FLOAT_LIST",
  "STRING_LIST",
];

const NEGATIVE_NUMBER_ARGUMENT_PATTERN = /^-(\d+|\d*\.\d+)$/;

const isValueListItemReadable = (item: string) =>
  item !== "" &&
  (!item.startsWith("-") || NEGATIVE_NUMBER_ARGUMENT_PATTERN.test(item));

const toArgumentWithValue = (argument: string, value: string) =>
  value === "" || value.startsWith("-")
    ? [`${argument}=${value}`]
    : [argument, value];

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
        value === "true"
          ? (parameter.true_value ?? "true")
          : (parameter.false_value ?? "false"),
      );

    if (parameter && VALUE_LIST_PARAMETER_TYPES.includes(parameter.type)) {
      const items = value.split(MULTI_SELECT_VALUE_SEPARATOR);

      if (!items.every(isValueListItemReadable))
        throw new Error(`Invalid value for parameter ${key}.`);

      return [argument, ...items];
    }

    return toArgumentWithValue(argument, value);
  });

export { buildProcessorCommandArguments };
