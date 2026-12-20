'use client';

import React from 'react';
import {
  AppButton,
  AppCard,
  AppStatusChip,
  ErrorState,
  LoadingState,
  PageHeader,
  notify,
} from '@pgcity/shared';
import { Check, Coffee, ShieldCheck, Soup, Sun, Utensils } from 'lucide-react';

const WEEKLY_MENU: Array<{
  day: string;
  meals: Array<{ meal: string; menu: string; time: string; calories: string }>;
}> = [
  {
    day: 'Monday',
    meals: [
      { meal: 'Breakfast', menu: 'Methi Thepla, Curd & Masala Chai', time: '7:30 - 9:30 AM', calories: '420 kcal' },
      { meal: 'Lunch', menu: 'Paneer Butter Masala, 4 Phulkas, Jeera Rice, Dal Tadka', time: '12:30 - 2:15 PM', calories: '720 kcal' },
      { meal: 'Dinner', menu: 'Sev Tameta, Bhakhri, Khichdi & Chaas', time: '7:30 - 9:30 PM', calories: '590 kcal' },
    ],
  },
  {
    day: 'Tuesday',
    meals: [
      { meal: 'Breakfast', menu: 'Kanda Poha, Boiled Chana & Coffee', time: '7:30 - 9:30 AM', calories: '390 kcal' },
      { meal: 'Lunch', menu: 'Chole Bhature, Pulao, Boondi Raita & Salad', time: '12:30 - 2:15 PM', calories: '780 kcal' },
      { meal: 'Dinner', menu: 'Mix Veg Handi, Phulkas & Green Moong Dal', time: '7:30 - 9:30 PM', calories: '560 kcal' },
    ],
  },
  {
    day: 'Wednesday',
    meals: [
      { meal: 'Breakfast', menu: 'Khaman Dhokla, Green Chutney & Chai', time: '7:30 - 9:30 AM', calories: '360 kcal' },
      { meal: 'Lunch', menu: 'Undhiyu Special, Puri, Shrikhand & Masala Chaas', time: '12:30 - 2:15 PM', calories: '810 kcal' },
      { meal: 'Dinner', menu: 'Dal Fry, Jeera Rice, Aloo Gobhi & Phulkas', time: '7:30 - 9:30 PM', calories: '600 kcal' },
    ],
  },
  {
    day: 'Thursday',
    meals: [
      { meal: 'Breakfast', menu: 'Upma, Coconut Chutney & Fresh Seasonal Fruit', time: '7:30 - 9:30 AM', calories: '370 kcal' },
      { meal: 'Lunch', menu: 'Rajma Chawal, Bhindi Fry & Phulka', time: '12:30 - 2:15 PM', calories: '710 kcal' },
      { meal: 'Dinner', menu: 'Kathol Mug, Bajra Rotlo, Kadhi & Khichdi', time: '7:30 - 9:30 PM', calories: '620 kcal' },
    ],
  },
  {
    day: 'Friday',
    meals: [
      { meal: 'Breakfast', menu: 'Aloo Paratha, White Butter & Curd', time: '7:30 - 9:30 AM', calories: '490 kcal' },
      { meal: 'Lunch', menu: 'Kadhai Paneer, Tawa Roti, Dal Makhani, Rice', time: '12:30 - 2:15 PM', calories: '760 kcal' },
      { meal: 'Dinner', menu: 'Pav Bhaji & Masala Pulao with Papad', time: '7:30 - 9:30 PM', calories: '690 kcal' },
    ],
  },
  {
    day: 'Saturday',
    meals: [
      { meal: 'Breakfast', menu: 'Idli Sambhar, Medu Vada & Filter Coffee', time: '8:00 - 10:00 AM', calories: '410 kcal' },
      { meal: 'Lunch', menu: 'Gujarati Full Thali (Farsan, 2 Shaak, Dal, Rice, Roti)', time: '12:30 - 2:30 PM', calories: '790 kcal' },
      { meal: 'Dinner', menu: 'Light Veg Pulao, Tomato Soup & Phulka', time: '7:30 - 9:30 PM', calories: '510 kcal' },
    ],
  },
  {
    day: 'Sunday',
    meals: [
      { meal: 'Breakfast', menu: 'Jalebi Fafda, Papaya Sambharo & Chai', time: '8:30 - 10:30 AM', calories: '520 kcal' },
      { meal: 'Lunch', menu: 'Sunday Feast: Hyderabadi Veg Biryani, Paneer Tikka, Gulab Jamun', time: '1:00 - 3:00 PM', calories: '880 kcal' },
      { meal: 'Dinner', menu: 'Maska Bun, Bhajiya & Gujarati Kadhi Khichdi', time: '7:30 - 9:30 PM', calories: '580 kcal' },
    ],
  },
];

export default function TiffinMenuPage() {
  const [selectedDay, setSelectedDay] = React.useState('Monday');
  const [rsvps, setRsvps] = React.useState<Record<string, boolean>>({});
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  const loadRsvps = React.useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/tiffin', { cache: 'no-store' });
      const json = (await res.json()) as { data?: Record<string, boolean>; error?: string };
      if (!res.ok || !json.data) throw new Error(json.error || 'Failed to load meal RSVPs');
      setRsvps(json.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load tiffin state');
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    loadRsvps();
  }, [loadRsvps]);

  const handleToggleMeal = async (day: string, meal: string, current: boolean) => {
    const nextVal = !current;
    try {
      const res = await fetch('/api/tiffin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ day, meal, attending: nextVal }),
      });
      const json = (await res.json()) as { data?: Record<string, boolean>; error?: string };
      if (!res.ok || !json.data) throw new Error(json.error || 'Failed to update RSVP');
      setRsvps(json.data);
      notify.success(
        nextVal ? 'Meal Confirmed' : 'Skipped Meal Recorded',
        `${day} ${meal} updated in PostgreSQL kitchen count.`
      );
    } catch (err) {
      notify.error('RSVP Error', err instanceof Error ? err.message : 'Try again');
    }
  };

  const activeDayPlan = WEEKLY_MENU.find((d) => d.day === selectedDay) ?? WEEKLY_MENU[0];

  return (
    <div className="space-y-6">
      <PageHeader
        title="FSSAI Hygiene Kitchen & Weekly Tiffin RSVP"
        subtitle="Confirm your dining headcount daily so PG kitchens cook fresh with zero waste"
        actions={<AppStatusChip label="FSSAI Grade A+ Kitchens" color="success" icon={<ShieldCheck className="w-3.5 h-3.5" />} />}
      />

      {/* Day Pills */}
      <div className="flex items-center gap-2 max-w-full overflow-x-auto flex-nowrap [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {WEEKLY_MENU.map((item) => (
          <AppButton
            key={item.day}
            type="button"
            variant="unstyled"
            size="unstyled"
            onClick={() => setSelectedDay(item.day)}
            className={`whitespace-nowrap shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
              selectedDay === item.day
                ? 'theme-soft-badge'
                : 'border-[var(--app-glass-border)] text-slate-600 dark:text-[#B4C2B8]'
            }`}
          >
            {item.day}
          </AppButton>
        ))}
      </div>

      {loading && <LoadingState label="Loading weekly meal RSVP schedule..." />}
      {error && <ErrorState message={error} onRetry={loadRsvps} />}

      {!loading && !error && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {activeDayPlan.meals.map((item) => {
            const key = `${activeDayPlan.day}_${item.meal}`;
            const attending = rsvps[key] ?? true;
            const MealIcon =
              item.meal === 'Breakfast' ? Coffee : item.meal === 'Lunch' ? Sun : Soup;

            return (
              <AppCard key={key} className="p-5 flex flex-col justify-between gap-4">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--theme-text)]">
                      <MealIcon className="w-4 h-4" />
                      {item.meal}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-500 dark:text-[#96A69B]">
                      {item.calories}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-[#F4F7F5] leading-snug">
                    {item.menu}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-[#96A69B] flex items-center gap-1.5">
                    <Utensils className="w-3.5 h-3.5" />
                    Serving Window: {item.time}
                  </p>
                </div>

                <AppButton
                  type="button"
                  variant="unstyled"
                  size="unstyled"
                  onClick={() => handleToggleMeal(activeDayPlan.day, item.meal, attending)}
                  className={`w-full py-2 px-3 rounded-[var(--app-radius-control)] text-xs font-bold border flex items-center justify-center gap-1.5 transition-all ${
                    attending
                      ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-700 dark:text-emerald-300'
                      : 'bg-[var(--app-surface-subtle)] border-[var(--app-glass-border)] text-slate-500 dark:text-[#96A69B]'
                  }`}
                >
                  <Check className="w-3.5 h-3.5" />
                  {attending ? 'Attending Meal (Tap to Skip)' : 'Skipped (Tap to Attend)'}
                </AppButton>
              </AppCard>
            );
          })}
        </div>
      )}
    </div>
  );
}
