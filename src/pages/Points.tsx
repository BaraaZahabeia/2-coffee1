import React from 'react';
import { motion } from 'framer-motion';
import { Star, Gift, History, ArrowRight, Coffee, Cookie, Tag, Package } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { useUserStore } from '@/store';
import { rewards } from '@/lib/mock-data';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';

const rewardIcons = {
  coffee: Coffee,
  cookie: Cookie,
  tag: Tag,
  package: Package,
};

export function Points() {
  const { user, transactions, addPointsTransaction } = useUserStore();
  const points = user?.pointsBalance || 1250;

  const nextReward = rewards.find((r) => r.pointsCost > points);
  const currentReward = [...rewards].reverse().find((r) => r.pointsCost <= points);
  const progress = nextReward
    ? ((points - (currentReward?.pointsCost || 0)) / (nextReward.pointsCost - (currentReward?.pointsCost || 0))) * 100
    : 100;

  const handleRedeem = (reward: typeof rewards[0]) => {
    if (points >= reward.pointsCost) {
      addPointsTransaction({
        userId: user?.id || 'guest',
        type: 'redeemed',
        amount: -reward.pointsCost,
        description: `استبدال: ${reward.name}`,
        rewardId: reward.id,
      });
      alert(`تهانينا! لقد استبدلت ${reward.name} بنجاح ✨`);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header title="النقاط" showBack />
      <main className="pt-16 pb-28 container-app space-y-6">
        {/* Membership Card */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="relative rounded-[var(--radius-card)] overflow-hidden bg-gradient-to-br from-warm-brown via-warm-brown/90 to-light-brown">
            <div className="absolute inset-0 opacity-10" aria-hidden="true">
              <svg viewBox="0 0 400 200" className="w-full h-full" preserveAspectRatio="none">
                <defs>
                  <pattern id="dots" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                    <circle cx="10" cy="10" r="1.5" fill="white" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#dots)" />
              </svg>
            </div>
            <div className="relative p-6 md:p-8">
              <div className="flex items-start justify-between gap-4 mb-6">
                <div>
                  <p className="text-white/70 text-sm font-arabic uppercase tracking-wider mb-1">
                    عضو منذ
                  </p>
                  <p className="font-heading text-xl font-bold text-white">
                    {user?.name || 'ضيف كريم'}
                  </p>
                </div>
                <div className="flex-shrink-0 w-16 h-16 rounded-xl bg-white/10 backdrop-blur-sm flex items-center justify-center">
                  <Star className="w-8 h-8 text-yellow-300" />
                </div>
              </div>

              <div className="flex items-baseline justify-between gap-4 mb-6">
                <div>
                  <p className="text-white/70 text-sm font-arabic mb-1">رصيد النقاط</p>
                  <motion.span
                    className="font-heading text-5xl md:text-6xl font-bold text-white"
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.3, type: 'spring', stiffness: 100 }}
                  >
                    {points.toLocaleString('ar-SA')}
                  </motion.span>
                  <p className="text-white/50 text-sm font-arabic mt-1">نقطة</p>
                </div>
                <div className="text-right">
                  <p className="text-white/70 text-sm font-arabic mb-1">المكافأة القادمة</p>
                  <p className="font-heading text-xl font-semibold text-white">
                    {nextReward ? nextReward.name : 'اكتملت المكافآت!'}
                  </p>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mb-6">
                <div className="flex items-center justify-between text-sm text-white/80 mb-2">
                  <span>{currentReward?.name || 'البداية'}</span>
                  <span>{nextReward ? `${points} / ${nextReward.pointsCost}` : 'ماكس'}</span>
                </div>
                <div className="h-3 bg-white/20 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-white rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min(progress, 100)}%` }}
                    transition={{ duration: 1, delay: 0.5, ease: 'easeOut' }}
                  />
                </div>
              </div>

              {/* Card footer */}
              <div className="flex items-center justify-between pt-4 border-t border-white/20">
                <div className="flex items-center gap-3 text-white/80">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                    <Star className="w-5 h-5 text-yellow-300" />
                  </div>
                  <div>
                    <p className="font-medium text-white">عضوية ذهبية</p>
                    <p className="text-xs text-white/60 font-arabic">مستوى متميز</p>
                  </div>
                </div>
                <Button variant="secondary" className="text-white bg-white/10 hover:bg-white/20 border border-white/20">
          <ArrowRight className="w-4 h-4 ml-1" />
          التفاصيل
        </Button>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Rewards */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <h2 className="font-heading text-xl font-semibold text-black-deep mb-4 px-4">المكافآت المتاحة</h2>
          <div className="grid gap-4" role="list" aria-label="قائمة المكافآت">
            {rewards.map((reward) => {
              const canRedeem = points >= reward.pointsCost;
              const Icon = rewardIcons[reward.icon as keyof typeof rewardIcons] || Gift;
              const isCurrent = currentReward?.id === reward.id;

              return (
                <motion.article
                  key={reward.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className={cn(
                    'card-product p-4 flex items-center gap-4 relative overflow-hidden',
                    !canRedeem && 'opacity-60'
                  )}
                  role="listitem"
                >
                  <div className={cn(
                    'w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0',
                    canRedeem ? 'bg-warm-brown/10 text-warm-brown' : 'bg-soft-gray text-black-deep/30'
                  )}>
                    <Icon className="w-7 h-7" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <h3 className="font-heading text-base font-semibold text-black-deep truncate">
                        {reward.name}
                      </h3>
                      {isCurrent && (
                        <Badge variant="success" className="text-xs">
                          الحالي
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-black-deep/60 truncate">{reward.description}</p>
                  </div>

                  <div className="flex items-center gap-3 flex-shrink-0">
                    <div className="text-right">
                      <span className={cn(
                        'font-heading text-xl font-bold',
                        canRedeem ? 'text-warm-brown' : 'text-black-deep/30'
                      )}>
                        {reward.pointsCost.toLocaleString('ar-SA')}
                      </span>
                      <span className="text-xs text-black-deep/50 font-arabic"> نقطة</span>
                    </div>
                    <Button
                      variant={canRedeem ? 'primary' : 'ghost'}
                      size="sm"
                      onClick={() => handleRedeem(reward)}
                      disabled={!canRedeem}
                      className="whitespace-nowrap"
                    >
                      {canRedeem ? 'استبدال' : 'قريباً'}
                    </Button>
                  </div>

                  {!canRedeem && (
                    <div className="absolute inset-0 bg-white/50 flex items-center justify-center">
                      <svg className="w-6 h-6 text-black-deep/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                    </div>
                  )}
                </motion.article>
              );
            })}
          </div>
        </motion.section>

        {/* Points History */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="flex items-center justify-between mb-4 px-4">
            <h2 className="font-heading text-xl font-semibold text-black-deep">سجل النقاط</h2>
            <span className="text-sm text-black-deep/50 font-arabic">
              {transactions.length} معاملة
            </span>
          </div>

          {transactions.length === 0 ? (
            <EmptyState
              icon={History}
              title="لا يوجد سجل نقاط بعد"
              description="ستظهر هنا جميع عمليات اكتساب واستبدال النقاط"
            />
          ) : (
            <Card className="overflow-hidden">
              <div className="divide-y divide-soft-gray">
                {transactions.slice(0, 10).map((tx) => (
                  <motion.div
                    key={tx.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3 }}
                    className="px-4 py-4 flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <div className={cn(
                        'w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0',
                        tx.type === 'earned' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                      )}>
                        {tx.type === 'earned' ? (
                          <Star className="w-5 h-5 fill-current" />
                        ) : (
                          <Gift className="w-5 h-5" />
                        )}
                      </div>
                      <div className="min-w-0">
                        <p className="font-medium text-black-deep truncate">{tx.description}</p>
                        <p className="text-xs text-black-deep/50 font-arabic">
                          {new Date(tx.createdAt).toLocaleString('ar-SA')}
                        </p>
                      </div>
                    </div>
                    <span className={cn(
                      'font-heading font-bold text-lg whitespace-nowrap flex-shrink-0',
                      tx.type === 'earned' ? 'text-green-600' : 'text-red-600'
                    )}>
                      {tx.type === 'earned' ? '+' : ''}{tx.amount.toLocaleString('ar-SA')}
                    </span>
                  </motion.div>
                ))}
              </div>
            </Card>
          )}
        </motion.section>
      </main>
    </div>
  );
}