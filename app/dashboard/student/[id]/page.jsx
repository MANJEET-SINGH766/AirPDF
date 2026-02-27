import { getUser } from "../../../../actions/users";
import { getUserOrders } from "../../../../actions/orders";
import UserInfo from "./_components/userinfo";
import OrdersList from "./_components/OrdersList";

export default async function StudentDashboardPage({ params }) {
  const user = await getUser();

  let orders = [];
  try {
    orders = await getUserOrders();
  } catch {
    orders = [];
  }

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-violet-50 via-background to-indigo-50 dark:from-violet-950/20 dark:via-background dark:to-indigo-950/20">
      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8882_1px,transparent_1px),linear-gradient(to_bottom,#8882_1px,transparent_1px)] bg-[size:32px_32px]" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* User Welcome Header */}
        <UserInfo user={user} />

        {/* Orders Section */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold">
                Your{" "}
                <span className="bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
                  Orders
                </span>
              </h2>
              <p className="text-sm text-muted-foreground mt-1">
                Track all your print orders in one place
              </p>
            </div>
            {orders.length > 0 && (
              <span className="text-xs font-medium text-muted-foreground bg-muted px-3 py-1.5 rounded-full">
                {orders.length} {orders.length === 1 ? "order" : "orders"}
              </span>
            )}
          </div>

          <OrdersList orders={orders} />
        </section>
      </div>
    </div>
  );
}
