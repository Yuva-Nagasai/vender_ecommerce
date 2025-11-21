import { GlassCard } from './GlassCard';
import { Trophy, Users, Zap, TrendingUp, Gift, Award, Target, Flame } from 'lucide-react';
import { mockLoyalty, mockReferrals, mockChainBenefits } from '../data/mockData';

export function Dashboard() {
  const tierColors = {
    Bronze: 'from-orange-600 to-orange-800',
    Silver: 'from-gray-400 to-gray-600',
    Gold: 'from-yellow-400 to-yellow-600',
    Platinum: 'from-cyan-400 to-blue-500',
    Diamond: 'from-purple-400 to-pink-500'
  };

  const benefitIcons = {
    purchase_streak: Flame,
    vendor_loyalty: Award,
    category_expert: Target
  };

  const benefitLabels = {
    purchase_streak: 'Purchase Streak',
    vendor_loyalty: 'Vendor Loyalty',
    category_expert: 'Category Expert'
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-primary mb-2">Enterprise Dashboard</h2>
          <p className="text-secondary">Track your rewards, referrals, and exclusive benefits</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <GlassCard className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${tierColors[mockLoyalty.tier]} flex items-center justify-center`}>
              <Trophy className="w-6 h-6 text-white" />
            </div>
            <div className="text-right">
              <div className="text-xs text-secondary mb-1">Loyalty Tier</div>
              <div className="text-xl font-bold text-primary">{mockLoyalty.tier}</div>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-secondary">Current Points</span>
              <span className="font-bold text-accent">{mockLoyalty.points.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-secondary">Lifetime</span>
              <span className="font-semibold text-primary">{mockLoyalty.lifetime_points.toLocaleString()}</span>
            </div>
          </div>
          <div className="mt-4 h-2 bg-surface rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-amber-400 to-orange-500 rounded-full" style={{ width: '75%' }}></div>
          </div>
          <div className="mt-2 text-xs text-secondary text-center">75% to Diamond tier</div>
        </GlassCard>

        <GlassCard className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
              <Users className="w-6 h-6 text-white" />
            </div>
            <div className="text-right">
              <div className="text-xs text-secondary mb-1">Referrals</div>
              <div className="text-xl font-bold text-primary">{mockReferrals.length}</div>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-secondary">Completed</span>
              <span className="font-bold text-green-500">
                {mockReferrals.filter(r => r.status === 'completed' || r.status === 'rewarded').length}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-secondary">Pending</span>
              <span className="font-semibold text-yellow-500">
                {mockReferrals.filter(r => r.status === 'pending').length}
              </span>
            </div>
          </div>
          <button className="mt-4 w-full py-2.5 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg text-sm font-semibold text-white hover:shadow-lg hover:shadow-blue-500/30 transition-all">
            Invite Friends
          </button>
        </GlassCard>

        <GlassCard className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center">
              <Gift className="w-6 h-6 text-white" />
            </div>
            <div className="text-right">
              <div className="text-xs text-secondary mb-1">Total Rewards</div>
              <div className="text-xl font-bold text-primary">
                {mockReferrals.reduce((sum, r) => sum + r.reward_points, 0).toLocaleString()}
              </div>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-secondary">This Month</span>
              <span className="font-bold text-accent">+1,240</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-secondary">Growth</span>
              <span className="font-semibold text-green-500">+24%</span>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2 text-xs text-secondary">
            <TrendingUp className="w-4 h-4 text-green-500" />
            <span>Trending upward this quarter</span>
          </div>
        </GlassCard>

        <GlassCard className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
              <Zap className="w-6 h-6 text-white" fill="white" />
            </div>
            <div className="text-right">
              <div className="text-xs text-secondary mb-1">Chain Benefits</div>
              <div className="text-xl font-bold text-primary">{mockChainBenefits.length}</div>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-secondary">Avg Multiplier</span>
              <span className="font-bold text-accent">
                {(mockChainBenefits.reduce((sum, b) => sum + b.multiplier, 0) / mockChainBenefits.length).toFixed(1)}x
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-secondary">Max Level</span>
              <span className="font-semibold text-primary">
                {Math.max(...mockChainBenefits.map(b => b.level))}
              </span>
            </div>
          </div>
          <div className="mt-4 text-xs text-center px-3 py-2 bg-gradient-to-r from-amber-400/10 to-orange-500/10 border border-amber-400/20 rounded-lg text-amber-400">
            Active Benefits Boosting Rewards
          </div>
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GlassCard className="p-6">
          <h3 className="text-xl font-bold text-primary mb-6 flex items-center gap-2">
            <Zap className="w-5 h-5 text-amber-400" />
            Chain Benefits
          </h3>
          <div className="space-y-4">
            {mockChainBenefits.map((benefit) => {
              const Icon = benefitIcons[benefit.benefit_type];
              return (
                <div key={benefit.id} className="p-4 bg-surface/30 rounded-xl border border-white/5">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <div className="font-semibold text-primary">{benefitLabels[benefit.benefit_type]}</div>
                        <div className="text-xs text-secondary">Level {benefit.level}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-accent">{benefit.multiplier}x</div>
                      <div className="text-xs text-secondary">Multiplier</div>
                    </div>
                  </div>
                  <div className="h-1.5 bg-surface rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-amber-400 to-orange-500 rounded-full"
                      style={{ width: `${(benefit.level / 10) * 100}%` }}
                    ></div>
                  </div>
                  <div className="mt-2 text-xs text-secondary">
                    {benefit.expires_at ? `Expires ${new Date(benefit.expires_at).toLocaleDateString()}` : 'Permanent benefit'}
                  </div>
                </div>
              );
            })}
          </div>
        </GlassCard>

        <GlassCard className="p-6">
          <h3 className="text-xl font-bold text-primary mb-6 flex items-center gap-2">
            <Users className="w-5 h-5 text-blue-400" />
            Recent Referrals
          </h3>
          <div className="space-y-4">
            {mockReferrals.map((referral) => (
              <div key={referral.id} className="p-4 bg-surface/30 rounded-xl border border-white/5">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white font-bold">
                      {referral.referred_id.slice(-2).toUpperCase()}
                    </div>
                    <div>
                      <div className="font-semibold text-primary">User {referral.referred_id.slice(-6)}</div>
                      <div className="text-xs text-secondary">{new Date(referral.created_at).toLocaleDateString()}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      referral.status === 'rewarded' ? 'bg-green-500/20 text-green-400' :
                      referral.status === 'completed' ? 'bg-blue-500/20 text-blue-400' :
                      'bg-yellow-500/20 text-yellow-400'
                    }`}>
                      {referral.status.charAt(0).toUpperCase() + referral.status.slice(1)}
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-secondary">Reward Points</span>
                  <span className="font-bold text-accent">+{referral.reward_points}</span>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
