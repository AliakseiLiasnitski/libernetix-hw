export const maskSensitiveData = (
  data: Record<string, unknown>,
  fieldsToMask: { name: string, maskRule?: (value: string) => string }[],
) => {
  const sensitiveFields = new Map(fieldsToMask.map((field) => ([field.name, field])));

  return Object.entries(data).reduce<Record<string, unknown>>(
    (acc: Record<string, unknown>, [key, val]) => {
      const sensitiveField = sensitiveFields.get(key);

      if (!sensitiveField) {
        acc[key] = val;
        return acc;
      }

      const maskRule = sensitiveField.maskRule || (() => '***');
      acc[key] = maskRule(val as string);

      return acc;
    },
    {},
  );
};
