import { useEffect, useState } from "react";
import API from "@/api/axios";
import { Badge } from "@/components/ui/badge";
import { Table, TableHeader, TableRow, TableCell, TableHead, TableBody } from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";

export default function MyOrders() {
  const [orders, setOrders] = useState(null);

  useEffect(() => {
    API.get("/my-orders").then((res) => {
      setOrders(res.data.orders);
    });
  }, []);

  if (!orders) {
    return (
      <div className="space-y-3">
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
      </div>
    );
  }

  return (
    <div className="p-4">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>ID</TableHead>
            <TableHead>Shop</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {orders.map((o) => (
            <TableRow key={o.id}>
              <TableCell>{o.id}</TableCell>
              <TableCell>{o.shop_id}</TableCell>
              <TableCell>
                <Badge
                  className={
                    o.status === "completed"
                      ? "bg-green-500"
                      : o.status === "paid"
                      ? "bg-blue-500"
                      : "bg-yellow-500"
                  }
                >
                  {o.status}
                </Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
