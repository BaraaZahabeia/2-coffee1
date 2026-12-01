import React from 'react';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/Badge';
import { EmptyState } from '@/components/ui/EmptyState';
import { Truck, CheckCircle, XCircle, Clock, Package } from 'lucide-react';

const statusConfig = {
  preparing: { label: 'جاري التحضير', icon: Clock, color: 'preparing' as const },
  ready: { label: 'جاهز للاستلام', icon: CheckCircle, color: 'ready' as const },
  completed: { label: 'مكتمل', icon: CheckCircle, color: 'completed' as const },
  cancelled: { label: 'ملغي', icon: XCircle, color: 'cancelled' as const },
};

const tabs = [
  { id: 'preparing', label: 'جاري التحضير', statuses: ['preparing', 'ready'] as OrderStatus[] },
  { id: 'completed', label: 'مكتمل', statuses: ['completed'] as OrderStatus[] },
  { id: 'cancelled', label: 'ملغي', statuses: ['cancelled'] as OrderStatus[] },
];

type OrderStatus = 'preparing' | 'ready' | 'completed' | 'cancelled';

interface Order {
  id: string;
  orderNumber: string;
  status: OrderStatus;
  totalAmount: number;
  items: { product: { name: string; image: string }; quantity: number; price: number }[];
  createdAt: string;
  estimatedReadyAt?: string;
}

const mockOrders: Order[] = [
  {
    id: '1',
    orderNumber: '2C-241201-001',
    status: 'preparing',
    totalAmount: 58,
    items: [
      { product: { name: 'كابتشينو', image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=100&h=100&fit=crop' }, quantity: 2, price: 18 },
      { product: { name: 'كرواسون زبدة', image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=100&h=100&fit=crop' }, quantity: 1, price: 15 },
    ],
    createdAt: '2024-12-01T10:30:00Z',
    estimatedReadyAt: '2024-12-01T10:40:00Z',
  },
  {
    id: '2',
    orderNumber: '2C-241201-002',
    status: 'ready',
    totalAmount: 42,
    items: [
      { product: { name: 'فلت وايت', image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=100&h=100&fit=crop' }, quantity: 1, price: 20 },
      { product: { name: 'تشيز كيك', image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=100&h=100&fit=crop' }, quantity: 1, price: 22 },
    ],
    createdAt: '2024-12-01T09:15:00Z',
  },
  {
    id: '3',
    orderNumber: '2C-241130-001',
    status: 'completed',
    totalAmount: 75,
    items: [
      { product: { name: 'في 60', image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=100&h=100&fit=crop' }, quantity: 1, price: 25 },
      { product: { name: 'كولد برو', image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=100&h=100&fit=crop' }, quantity: 2, price: 20 },
    ],
    createdAt: '2024-11-30T16:45:00Z',
  },
  {
    id: '4',
    orderNumber: '2C-241129-003',
    status: 'cancelled',
    totalAmount: 35,
    items: [
      { product: { name: 'موكا', image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=100&h=100&fit=crop' }, quantity: 1, price: 22 },
      { product: { name: 'شوكولاتة ساخنة', image: 'https://images.unsplash.com/photo-1542990253-0d0f5be5c0c3?w=100&h=100&fit=crop' }, quantity: 1, price: 20 },
    ],
    createdAt: '2024-11-29T14:20:00Z',
  },
];

export function Orders() {
  const [activeTab, setActiveTab] = useState('preparing');

  const filteredOrders = mockOrders.filter((order) => {
    const tab = tabs.find((t) => t.id === activeTab);
    return tab?.statuses.includes(order.status as 'preparing' | 'ready' | 'completed' | 'cancelled');
  });

  const getStatusConfig = (status: OrderStatus) => statusConfig[status];

  const formatCurrency = (amount: number) => amount.toLocaleString('ar-SA') + ' ر.س';

  const formatRelativeTime = (date: string) => {
    const now = new Date();
    const then = new Date(date);
    const diffMs = now.getTime() - then.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'الآن';
    if (diffMins < 60) return `منذ ${diffMins} دقيقة`;
    if (diffHours < 24) return `منذ ${diffHours} ساعة`;
    if (diffDays < 7) return `منذ ${diffDays} يوم`;
    return new Date(date).toLocaleDateString('ar-SA');
  };

  return (
    <div className="min-h-screen bg-white">
      <Header title="الطلبات" showBack />
      <main className="pt-16 pb-28 container-app">
        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mb-6"
          role="tablist"
          aria-label="حالة الطلبات"
        >
          <div className="flex gap-2 bg-cream-beige rounded-[var(--radius-button)] p-1">
            {tabs.map((tab) => {
              const count = mockOrders.filter((o) => tab.statuses.includes(o.status as 'preparing' | 'ready' | 'completed' | 'cancelled')).length;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`panel-${tab.id}`}
                  className={cn(
                    'flex-1 py-2.5 px-4 rounded-[var(--radius-input)] text-sm font-medium transition-all duration-200',
                    isActive
                      ? 'bg-white text-warm-brown shadow-[0_2px_8px_rgba(10,10,10,0.08)]'
                      : 'text-black-deep/60 hover:text-black-deep/90'
                  )}
                >
                  <span className="flex items-center justify-center gap-1">
                    {tab.label}
                    <span className={cn(
                      'w-5 h-5 rounded-full text-xs flex items-center justify-center',
                      isActive ? 'bg-warm-brown text-white' : 'bg-soft-gray text-black-deep/50'
                    )}>
                      {count}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Orders List */}
        <div id={`panel-${activeTab}`} role="tabpanel" aria-labelledby={`tab-${activeTab}`}>
          {filteredOrders.length === 0 ? (
            <EmptyState
              icon={Package}
              title={
                activeTab === 'preparing'
                  ? 'لا توجد طلبات جارية'
                  : activeTab === 'completed'
                  ? 'لا توجد طلبات مكتملة'
                  : 'لا توجد طلبات ملغية'
              }
              description={
                activeTab === 'preparing'
                  ? 'عندما تقدم طلباً، سيظهر هنا مع حالته'
                  : activeTab === 'completed'
                  ? 'طلباتك المكتملة ستظهر هنا'
                  : 'طلباتك الملغية ستظهر هنا'
              }
            />
          ) : (
            <div className="space-y-4" role="list" aria-label={`${tabs.find(t => t.id === activeTab)?.label} الطلبات`}>
              {filteredOrders.map((order, index) => {
                const status = getStatusConfig(order.status);
                const StatusIcon = status.icon;

                return (
                  <motion.article
                    key={order.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    className="card-product overflow-hidden"
                    role="listitem"
                  >
                    <div className="p-4">
                      {/* Header */}
                      <div className="flex items-start justify-between gap-4 mb-4">
                        <div>
                          <p className="font-heading text-lg font-semibold text-black-deep">
                            طلب #{order.orderNumber}
                          </p>
                          <p className="text-sm text-black-deep/50 font-arabic mt-0.5">
                            {formatRelativeTime(order.createdAt)}
                          </p>
                        </div>
                        <Badge variant={status.color}>{status.label}</Badge>
                      </div>

                      {/* Items */}
                      <div className="space-y-3 mb-4 divide-y divide-soft-gray">
                        {order.items.map((item, i) => (
                          <div key={i} className="flex items-center gap-3 py-2 last:pb-0">
                            <img
                              src={item.product.image}
                              alt={item.product.name}
                              className="w-12 h-12 rounded-xl object-cover bg-cream-beige"
                            />
                            <div className="flex-1 min-w-0">
                              <p className="font-medium text-black-deep truncate">{item.product.name}</p>
                              <p className="text-sm text-black-deep/50 font-arabic">
                                كمية: {item.quantity} × {formatCurrency(item.price)}
                              </p>
                            </div>
                            <span className="font-heading font-semibold text-warm-brown whitespace-nowrap">
                              {formatCurrency(item.price * item.quantity)}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Footer */}
                      <div className="flex items-center justify-between pt-3 border-t border-soft-gray">
                        <div className="flex items-center gap-2 text-sm text-black-deep/60">
                          <Truck className="w-4 h-4" />
                          <span>توصيل للفرع</span>
                        </div>
                        <div className="text-left">
                          <p className="text-sm text-black-deep/50 font-arabic">الإجمالي</p>
                          <p className="font-heading text-xl font-bold text-warm-brown">
                            {formatCurrency(order.totalAmount)}
                          </p>
                        </div>
                      </div>

                      {/* Action for preparing/ready */}
                      {(order.status === 'preparing' || order.status === 'ready') && (
                        <div className="mt-4 p-3 bg-cream-beige rounded-[var(--radius-input)]">
                          <div className="flex items-center gap-2 text-sm text-black-deep/70">
                            <StatusIcon className="w-4 h-4 text-warm-brown" />
                            <span>
                              {order.status === 'preparing'
                                ? `مقدر وقت الاستعداد: ${order.estimatedReadyAt ? formatRelativeTime(order.estimatedReadyAt) : 'قريباً'}`
                                : 'طلبك جاهز للاستلام!'}
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  </motion.article>
                );
              })}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}