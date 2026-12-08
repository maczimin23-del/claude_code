import { getOrderForAdmin } from "@/lib/actions/orders";
import { AdminOrderDetailView } from "@/components/AdminOrderDetailView";

// Требует сессию владельца (cookies) и свежие данные из базы на каждый
// запрос — не кандидат на статический shell.
export const instant = false;

export default async function AdminOrderDetailPage({ params }: PageProps<"/admin/dashboard/[token]">) {
  const { token } = await params;
  const order = await getOrderForAdmin(token);

  return <AdminOrderDetailView order={order} />;
}
