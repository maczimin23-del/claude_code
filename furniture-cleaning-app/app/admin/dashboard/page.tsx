import { listOrdersForAdmin } from "@/lib/actions/orders";
import { AdminOrderList } from "@/components/AdminOrderList";

// Требует сессию владельца (cookies) и свежие данные из базы на каждый
// запрос — не кандидат на статический shell.
export const instant = false;

export default async function AdminDashboardPage() {
  const orders = await listOrdersForAdmin();

  return <AdminOrderList orders={orders} />;
}
