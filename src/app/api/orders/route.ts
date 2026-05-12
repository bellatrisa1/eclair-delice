import { NextRequest, NextResponse } from 'next/server';
import { orderSchema } from '@/lib/validators';
import ordersData from '@/data/orders.json';
import fs from 'fs';
import path from 'path';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Валидация через Zod
    const validatedData = orderSchema.parse(body);

    // Создаём новый заказ
    const newOrder = {
      id: `order_${Date.now()}`,
      userId: body.userId || 'guest',
      items: body.items,
      total: body.total,
      status: 'pending' as const,
      createdAt: new Date().toISOString(),
      ...validatedData,
    };

    // Сохраняем в JSON (в production — БД)
    const ordersPath = path.join(process.cwd(), 'src/data/orders.json');
    const currentOrders = Array.isArray(ordersData) ? ordersData : [];
    const orders = [...currentOrders, newOrder];
    fs.writeFileSync(ordersPath, JSON.stringify(orders, null, 2));

    return NextResponse.json(
      { success: true, order: newOrder },
      { status: 201 }
    );
  } catch (err) {
    console.error('Order creation error:', err);
    return NextResponse.json(
      { success: false, error: 'Invalid order data' },
      { status: 400 }
    );
  }
}

export async function GET() {
  const orders = Array.isArray(ordersData) ? ordersData : [];
  return NextResponse.json({ orders });
}
