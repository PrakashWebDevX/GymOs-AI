import { motion } from 'framer-motion';
import { Card } from '../../components/common/Card.jsx';
import { Badge } from '../../components/common/Badge.jsx';
import { SUPPLEMENTS } from '../../constants/fitness.js';

export function SupplementsPage({ profile, metrics }) {
  return (
    <div className="space-y-5 animate-fadeIn">
      <div className="flex items-center justify-between">
        <h1 className="font-syne text-lg font-bold">Supplement Stack</h1>
        <Badge variant="blue">AI Recommended</Badge>
      </div>

      <Card className="bg-gradient-to-br from-[var(--gym-blue)]/10 to-[var(--gym-purple)]/5 border-[var(--gym-blue)]/20">
        <div className="flex items-start gap-3">
          <span className="text-2xl">🤖</span>
          <div>
            <p className="font-syne text-sm font-semibold mb-1">AI Analysis — {profile.weight}kg, {profile.experience}</p>
            <p className="text-xs text-[var(--gym-muted)] leading-relaxed">
              Based on your goal ({metrics?.goalLabel}), here's your stack ranked by ROI. Start with Creatine + Vitamin D — highest evidence, lowest cost.
            </p>
          </div>
        </div>
      </Card>

      <div className="space-y-3">
        {SUPPLEMENTS.map((supp, i) => (
          <motion.div key={supp.id} initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }} transition={{ delay: i*0.07 }}>
            <Card className="flex items-start gap-3 p-4">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0" style={{ background: supp.color }}>
                {supp.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <p className="font-syne text-sm font-semibold">{supp.name}</p>
                  <Badge variant="orange" size="xs">#{i+1}</Badge>
                </div>
                <p className="text-xs text-[var(--gym-muted)] mt-1">
                  <span className="font-medium text-[var(--gym-text)]">Dose: </span>
                  {supp.id === 'creatine' ? `5g daily (body weight: ${profile.weight}kg)` : supp.dose}
                </p>
                <p className="text-xs text-[var(--gym-accent2)] mt-0.5">⏰ {supp.timing}</p>
                <div className="flex flex-wrap gap-1 mt-2">
                  {supp.benefits.map(b => (
                    <span key={b} className="text-[9px] px-2 py-0.5 rounded-full bg-[var(--gym-surface)] text-[var(--gym-muted)]">{b}</span>
                  ))}
                </div>
                <p className="text-[10px] text-[var(--gym-dim)] mt-2 italic leading-relaxed">{supp.note}</p>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      <Card>
        <p className="font-syne text-xs font-semibold mb-3">⚡ Creatine Calculator</p>
        <div className="grid grid-cols-2 gap-3">
          {[
            { label: 'Daily Dose', value: '5g', note: 'Maintenance phase' },
            { label: 'Loading (opt.)', value: '20g/day', note: '5 days accelerated' },
            { label: 'Extra Water', value: '+500ml', note: 'On top of daily goal' },
            { label: 'See Results', value: '2–4 wks', note: 'Strength & volume' },
          ].map(item => (
            <div key={item.label} className="bg-[var(--gym-surface)] rounded-xl p-3">
              <p className="text-[10px] text-[var(--gym-muted)]">{item.label}</p>
              <p className="font-syne text-base font-bold mt-0.5">{item.value}</p>
              <p className="text-[9px] text-[var(--gym-dim)]">{item.note}</p>
            </div>
          ))}
        </div>
      </Card>

      <div className="p-4 rounded-xl border" style={{ background:'rgba(255,140,66,0.08)', borderColor:'rgba(255,140,66,0.2)' }}>
        <p className="text-xs text-[var(--gym-accent2)] leading-relaxed">
          ⚠️ <strong>Educational guidance only.</strong> Not medical advice. Consult a healthcare professional before starting any supplement. Individual results vary.
        </p>
      </div>
    </div>
  );
}
