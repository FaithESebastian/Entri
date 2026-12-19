import { Product } from "../models/Product.js";
import { productIdentifierFilter } from "../utils/productIdentifier.js";

const productFields = [
  "name",
  "category",
  "price",
  "originalPrice",
  "rating",
  "stockQuantity",
  "imageUrl",
  "images",
  "description",
  "highlights",
  "reviews",
  "brand",
  "availability",
  "specifications",
  "inStock",
];
const createFields = ["id", "catalogId", ...productFields];
const requiredFields = ["name", "category", "price"];
const productProjection = [
  "id",
  "catalogId",
  ...productFields,
].join(" ");

function apiError(statusCode, message) {
  return Object.assign(new Error(message), { statusCode });
}

function hasOwn(object, key) {
  return Object.prototype.hasOwnProperty.call(object, key);
}

function readProductPayload(body, allowedFields) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    throw apiError(400, "A product object is required.");
  }

  const unknownFields = Object.keys(body).filter(
    (field) => !allowedFields.includes(field),
  );
  if (unknownFields.length) {
    throw apiError(400, `Unsupported product fields: ${unknownFields.join(", ")}.`);
  }

  return Object.fromEntries(
    allowedFields
      .filter((field) => hasOwn(body, field))
      .map((field) => [field, body[field]]),
  );
}

function serializeProduct(product) {
  const { _id, id, catalogId, ...fields } = product;
  return { ...fields, id: String(id ?? catalogId ?? _id) };
}

function identifierValues(value) {
  if (typeof value === "string" && value.trim() === "") {
    throw apiError(400, "Product identifiers must not be empty.");
  }
  if (
    typeof value !== "string" &&
    (typeof value !== "number" || !Number.isFinite(value))
  ) {
    throw apiError(400, "Product identifiers must be strings or finite numbers.");
  }

  const values = [value];
  if (typeof value === "string" && Number.isFinite(Number(value))) {
    values.push(Number(value));
  } else if (typeof value === "number") {
    values.push(String(value));
  }
  return values;
}

async function ensureIdentifiersAvailable(payload) {
  const alternatives = [];
  for (const field of ["id", "catalogId"]) {
    if (hasOwn(payload, field)) {
      for (const value of identifierValues(payload[field])) {
        alternatives.push({ id: value }, { catalogId: value });
      }
    }
  }

  if (
    alternatives.length &&
    (await Product.exists({ $or: alternatives }))
  ) {
    throw apiError(409, "A product with that id or catalogId already exists.");
  }
}

function filteredProductQuery(query) {
  const filters = {};

  if (query.category !== undefined) {
    if (typeof query.category !== "string" || !query.category.trim()) {
      throw apiError(400, "category must be a non-empty string.");
    }
    filters.category = query.category.trim();
  }

  if (query.maxPrice !== undefined) {
    if (typeof query.maxPrice !== "string" || !query.maxPrice.trim()) {
      throw apiError(400, "maxPrice must be a non-negative number.");
    }

    const maxPrice = Number(query.maxPrice);
    if (!Number.isFinite(maxPrice) || maxPrice < 0) {
      throw apiError(400, "maxPrice must be a non-negative number.");
    }
    filters.price = { $lte: maxPrice };
  }

  return filters;
}

export async function getProducts(request, response, next) {
  try {
    const records = await Product.find(filteredProductQuery(request.query))
      .select(productProjection)
      .sort({ catalogId: 1, id: 1, _id: 1 })
      .lean();

    response.json({ products: records.map(serializeProduct) });
  } catch (error) {
    next(error);
  }
}

export async function getProductById(request, response, next) {
  try {
    const filter = productIdentifierFilter(request.params.id);
    if (!filter) throw apiError(400, "Invalid product ID.");

    const product = await Product.findOne(filter)
      .select(productProjection)
      .lean();

    if (!product) {
      throw apiError(404, "Product not found.");
    }

    response.json({ product: serializeProduct(product) });
  } catch (error) {
    next(error);
  }
}

export async function createProduct(request, response, next) {
  try {
    const payload = readProductPayload(request.body, createFields);
    await ensureIdentifiersAvailable(payload);

    const product = await Product.create(payload);
    response.status(201).json({ product: serializeProduct(product.toObject()) });
  } catch (error) {
    next(error);
  }
}

export async function updateProduct(request, response, next) {
  try {
    const payload = readProductPayload(request.body, productFields);
    const missingFields = requiredFields.filter(
      (field) => !hasOwn(payload, field),
    );
    if (missingFields.length) {
      throw apiError(
        400,
        `PUT requires these fields: ${requiredFields.join(", ")}.`,
      );
    }

    const filter = productIdentifierFilter(request.params.id);
    if (!filter) throw apiError(400, "Invalid product ID.");

    const product = await Product.findOne(filter);
    if (!product) {
      throw apiError(404, "Product not found.");
    }

    for (const field of productFields) {
      product.set(field, hasOwn(payload, field) ? payload[field] : undefined);
    }

    await product.save();
    response.json({ product: serializeProduct(product.toObject()) });
  } catch (error) {
    next(error);
  }
}

export async function deleteProduct(request, response, next) {
  try {
    const filter = productIdentifierFilter(request.params.id);
    if (!filter) throw apiError(400, "Invalid product ID.");

    const product = await Product.findOneAndDelete(filter)
      .select(productProjection)
      .lean();

    if (!product) {
      throw apiError(404, "Product not found.");
    }

    response.json({
      message: "Product deleted.",
      product: serializeProduct(product),
    });
  } catch (error) {
    next(error);
  }
}
