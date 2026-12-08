import { getOrderByToken } from "@/lib/actions/orders";
import { OrderStatusView } from "@/components/OrderStatusView";

// Приватная заявка читается из базы на каждый запрос — статический shell
// для неё не нужен.
export const instant = false;

export default async function OrderStatusPage({ params }: PageProps<"/zayavka/[token]">) {
  const { token } = await params;
  const order = await getOrderByToken(token);

  return <OrderStatusView order={order} />;
}
