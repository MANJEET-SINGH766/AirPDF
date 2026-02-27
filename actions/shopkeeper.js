import { auth } from "../lib/auth";
import prisma from "../lib/prisma";

export const getorders = async () => {
    try {
        const session = await auth();
        if (!session?.user?.id) throw new Error("Unauthorized");

        // Find all orders for shops owned by the current user
        const orders = await prisma.order.findMany({
            where: {
                shopId:session?.user?.id
            },
            
            orderBy: { createdAt: "desc" },
        });
        console.log("these are the orders",orders)
        return orders;
    } catch (error) {
        console.error(error);
        return [];
    }
};