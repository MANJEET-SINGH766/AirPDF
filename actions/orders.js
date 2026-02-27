"use server";

import { auth } from "../lib/auth";
import prisma from "../lib/prisma";

/**
 * Get all orders for the currently authenticated user.
 * Includes related shop data for displaying shop names.
 * Returns orders sorted by newest first.
 */
export const getUserOrders = async () => {
    try {
        const session = await auth();

        if (!session?.user?.id) {
            throw new Error("Unauthorized");
        }

        const orders = await prisma.order.findMany({
            where: { customerId: session.user.id },
            include: {
                shop: {
                    select: {
                        id: true,
                        name: true,
                    },
                },
            },
            orderBy: { createdAt: "desc" },
        });

        return orders;
    } catch (error) {
        throw new Error(error.message || "Failed to fetch orders");
    }
};
