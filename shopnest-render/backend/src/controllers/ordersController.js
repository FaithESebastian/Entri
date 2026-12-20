import mongoose from "mongoose";
import { Order } from "../models/Order.js";
import { Product } from "../models/Product.js";
import {
  matchesProductIdentifier,
  productIdentifierFilter,
} from "../utils/productIdentifier.js";

const orderStatuses = ["pending", "shipped", "delivered"];
const maxItemsPerOrder = 50;

function apiError(statusCode, message) {
  return Object.assign(new Error(message), { statusCode });
}

function readOrderItems(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    throw apiError(400, "An order object is required.");
  }
  if (Object.keys(body).some((field) => field !== "items")) {
    throw apiError(400, "Only the items field may be provided.");
  }
  if (
    !Array.isArray(body.items) ||
    body.items.length === 0 ||
    body.items.length > maxItemsPerOrder
  ) {
    throw apiError(
      400,
      `An order must contain between 1 and ${maxItemsPerOrder} items.`,
    );
  }

  return body.items.map((item) => {
    if (!item || typeof item !== "object" || Array.isArray(item)) {
      throw apiError(400, "Each order item must be an object.");
    }

    const productId = item.productId ?? item.id ?? item.product?.id;
    const filter = productIdentifierFilter(productId);
    if (!filter) {
      throw apiError(400, "Each order item must include a valid productId.");
    }
    if (!Number.isInteger(item.quantity) || item.quantity < 1) {
      throw apiError(400, "Order item quantities must be positive integers.");
    }

    return { productId, filter, quantity: item.quantity };
  });
}

export async function createOrder(request, response, next) {
  try {
    const requestedItems = readOrderItems(request.body);
    const productFilters = requestedItems.flatMap(({ filter }) => filter.$or);
    const products = await Product.find({ $or: productFilters })
      .select("id catalogId name price")
      .lean();

    const items = requestedItems.map(({ productId, quantity }) => {
      const product = products.find((candidate) =>
        matchesProductIdentifier(candidate, productId),
      );
      if (!product) {
        throw apiError(404, "An order item references a product that was not found.");
      }

      return {
        name: product.name,
        quantity,
        price: Number(product.price),
      };
    });

    const rawTotal = items.reduce(
      (total, item) => total + item.price * item.quantity,
      0,
    );
    if (!Number.isFinite(rawTotal)) {
      throw apiError(400, "The order total is invalid.");
    }

    const order = await Order.create({
      userId: request.user.id,
      items,
      totalAmount: Math.round(rawTotal * 100) / 100,
    });
    await order.populate("userId", "email role");

    response.status(201).json({ order });
  } catch (error) {
    next(error);
  }
}

export async function getMyOrders(request, response, next) {
  try {
    const orders = await Order.find({ userId: request.user.id })
      .populate("userId", "email role")
      .sort({ createdAt: -1 })
      .lean();

    response.json({ orders });
  } catch (error) {
    next(error);
  }
}

export async function getOrders(request, response, next) {
  try {
    const orders = await Order.find()
      .populate("userId", "email role")
      .sort({ createdAt: -1 })
      .lean();

    response.json({ orders });
  } catch (error) {
    next(error);
  }
}

export async function getOrderById(request, response, next) {
  try {
    const { id } = request.params;
    if (!mongoose.isValidObjectId(id)) {
      throw apiError(400, "Invalid order ID.");
    }

    const filter = { _id: id };
    if (request.user.role !== "admin") {
      filter.userId = request.user.id;
    }

    const order = await Order.findOne(filter)
      .populate("userId", "email role")
      .lean();
    if (!order) {
      throw apiError(404, "Order not found.");
    }

    response.json({ order });
  } catch (error) {
    next(error);
  }
}

export async function updateOrderStatus(request, response, next) {
  try {
    const { id } = request.params;
    if (!mongoose.isValidObjectId(id)) {
      throw apiError(400, "Invalid order ID.");
    }

    const body = request.body;
    if (
      !body ||
      typeof body !== "object" ||
      Array.isArray(body) ||
      Object.keys(body).some((field) => field !== "status")
    ) {
      throw apiError(400, "A status field is required.");
    }
    if (!orderStatuses.includes(body.status)) {
      throw apiError(
        400,
        `status must be one of: ${orderStatuses.join(", ")}.`,
      );
    }

    const order = await Order.findByIdAndUpdate(
      id,
      { $set: { status: body.status } },
      { new: true, runValidators: true },
    ).populate("userId", "email role");

    if (!order) {
      throw apiError(404, "Order not found.");
    }

    response.json({ order });
  } catch (error) {
    next(error);
  }
}
