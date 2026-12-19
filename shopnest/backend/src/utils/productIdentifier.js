import mongoose from "mongoose";

export function productIdentifierFilter(identifier) {
  if (
    (typeof identifier !== "string" &&
      typeof identifier !== "number") ||
    (typeof identifier === "number" && !Number.isFinite(identifier))
  ) {
    return null;
  }

  const id = String(identifier);
  if (!id.trim()) return null;

  const alternatives = [{ id }, { catalogId: id }];
  const numericId = Number(id);

  if (Number.isFinite(numericId)) {
    alternatives.push({ id: numericId }, { catalogId: numericId });
  }
  if (mongoose.isValidObjectId(id)) {
    alternatives.push({ _id: id });
  }

  return { $or: alternatives };
}

export function matchesProductIdentifier(product, identifier) {
  const id = String(identifier);
  const numericId = Number(id);

  return [product.id, product.catalogId, product._id].some((value) => {
    if (value == null) return false;
    if (String(value) === id) return true;
    return (
      Number.isFinite(numericId) &&
      typeof value === "number" &&
      value === numericId
    );
  });
}
