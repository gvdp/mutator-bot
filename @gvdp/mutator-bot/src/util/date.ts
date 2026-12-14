/**
 * Current time as an ISO string, evaluated on every call.
 * Returns `TEST_DATE` instead when it is set, so tests and the sample-app output are deterministic.
 */
export const now = (): string => process.env.TEST_DATE || new Date(Date.now()).toISOString();
