import Ajv2020 from "ajv/dist/2020";
import addFormats from "ajv-formats";
export type {
  AccessMethod,
  AgeGroup,
  IncomeTier,
  PostalDataset,
  PostalPrefixEntry,
  PostalRangeEntry,
  PostalResolution,
  VentajaCategory,
  VentajaDataset,
  VentajaItem,
  VentajaPorVerificar,
  VentajaScope,
  VentajaSituation,
} from "./types";

const VENTAJAS_JSON_SCHEMA = {
  type: "object",
  additionalProperties: false,
  required: ["version", "lastUpdated", "items", "porVerificar"],
  properties: {
    version: { type: "string", format: "date" },
    lastUpdated: { type: "string", format: "date" },
    items: {
      type: "array",
      minItems: 30,
      items: {
        type: "object",
        additionalProperties: false,
        required: [
          "id",
          "title",
          "category",
          "scope",
          "minAge",
          "situations",
          "incomeTier",
          "accessMethod",
          "amountOrDiscount",
          "summary",
          "howToClaim",
          "verifiedAt",
          "sourceLabel",
          "sourceUrl",
          "status",
        ],
        properties: {
          id: { type: "string", pattern: "^[a-z0-9-]+$" },
          title: { type: "string", minLength: 5 },
          category: {
            type: "string",
            enum: [
              "transporte",
              "energia_hogar",
              "cultura_ocio",
              "salud",
              "fiscal_tasas",
              "turismo",
              "comercio_servicios",
            ],
          },
          scope: { type: "string", enum: ["estatal", "ccaa", "local", "empresa"] },
          ccaaSlug: { type: "string", minLength: 2 },
          ineCodes: {
            type: "array",
            minItems: 1,
            items: { type: "string", pattern: "^\\d{5}$" },
          },
          minAge: { type: "integer", minimum: 18, maximum: 95 },
          situations: {
            type: "array",
            minItems: 1,
            items: {
              type: "string",
              enum: [
                "jubilado_contributivo",
                "jubilado_pnc",
                "incapacidad_permanente",
                "mayor_sin_pension",
                "prejubilado_60",
              ],
            },
          },
          incomeTier: {
            type: "string",
            enum: ["todos", "pension_minima", "pnc", "bajos_ingresos"],
          },
          accessMethod: {
            type: "string",
            enum: ["direct_dni", "prior_application", "check_income"],
          },
          amountOrDiscount: { type: "string", minLength: 2 },
          summary: { type: "string", minLength: 20 },
          howToClaim: { type: "string", minLength: 15 },
          guidePath: { type: "string", pattern: "^/mayores/descuentos/" },
          validUntil: { type: "string", format: "date" },
          verifiedAt: { type: "string", format: "date" },
          sourceLabel: { type: "string", minLength: 2 },
          sourceUrl: { type: "string", format: "uri", pattern: "^https://" },
          status: { type: "string", const: "verificada" },
        },
      },
    },
    porVerificar: {
      type: "array",
      minItems: 1,
      items: {
        type: "object",
        additionalProperties: false,
        required: ["id", "title", "reason", "officialCheckUrl", "status"],
        properties: {
          id: { type: "string", pattern: "^[a-z0-9-]+$" },
          title: { type: "string", minLength: 5 },
          reason: { type: "string", minLength: 15 },
          officialCheckUrl: { type: "string", format: "uri", pattern: "^https://" },
          status: { type: "string", const: "por_verificar" },
        },
      },
    },
  },
} as const;

const ajv = new Ajv2020({ allErrors: true, strict: false });
addFormats(ajv);
const validateFn = ajv.compile(VENTAJAS_JSON_SCHEMA);

export function validateVentajasDataset(data: unknown): {
  valid: boolean;
  errors: string[];
} {
  const valid = Boolean(validateFn(data));
  const errors = (validateFn.errors ?? []).map(
    (err) => `${err.instancePath || "/"} ${err.message ?? "invalid"}`.trim()
  );
  return { valid, errors };
}
