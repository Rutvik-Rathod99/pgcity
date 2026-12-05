import 'package:flutter/material.dart';
import 'package:pgcity/core/constants/app_typography.dart';
import 'package:pgcity/core/theme/appearance_tokens.dart';
import 'package:pgcity/presentation/controllers/app_state.dart';
import 'package:pgcity/presentation/widgets/glass_ui.dart';

class TiffinMenuScreen extends StatefulWidget {
  final AppState appState;
  final String? pgName;

  const TiffinMenuScreen({super.key, required this.appState, this.pgName});

  @override
  State<TiffinMenuScreen> createState() => _TiffinMenuScreenState();
}

class _TiffinMenuScreenState extends State<TiffinMenuScreen> {
  int _selectedDayIndex = 0;
  final Map<String, bool> _mealRsvp = {
    'Breakfast': true,
    'Lunch': true,
    'High Tea': true,
    'Dinner': true,
  };

  final List<String> _days = [
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
    'Sunday',
  ];

  final Map<String, Map<String, dynamic>> _weeklyMenu = {
    'Monday': {
      'Breakfast': {
        'items': 'Poha, Sprouts, Banana, Chai / Milk',
        'time': '7:30 AM - 9:30 AM',
        'jain': true,
      },
      'Lunch': {
        'items':
            'Paneer Butter Masala, Roti, Dal Fry, Jeera Rice, Salad, Buttermilk',
        'time': '12:30 PM - 2:30 PM',
        'jain': true,
      },
      'High Tea': {
        'items': 'Samosa / Biscuits, Ginger Tea, Coffee',
        'time': '5:00 PM - 6:30 PM',
        'jain': false,
      },
      'Dinner': {
        'items': 'Sev Tameta Nu Shaak, Bhakri, Khichdi Kadhi, Papad, Pickle',
        'time': '7:30 PM - 9:30 PM',
        'jain': true,
      },
    },
    'Tuesday': {
      'Breakfast': {
        'items': 'Idli Sambhar, Coconut Chutney, Chai / Coffee',
        'time': '7:30 AM - 9:30 AM',
        'jain': true,
      },
      'Lunch': {
        'items':
            'Aloo Gobi, Gujarati Kadhi, Phulka Roti, Steamed Rice, Sweet Lassi',
        'time': '12:30 PM - 2:30 PM',
        'jain': true,
      },
      'High Tea': {
        'items': 'Khaman Dhokla, Mint Chutney, Tea',
        'time': '5:00 PM - 6:30 PM',
        'jain': true,
      },
      'Dinner': {
        'items': 'Chole Bhature / Roti, Veg Pulao, Raita, Gulab Jamun',
        'time': '7:30 PM - 9:30 PM',
        'jain': false,
      },
    },
    'Wednesday': {
      'Breakfast': {
        'items': 'Aloo Paratha, Curd, Pickle, Tea / Milk',
        'time': '7:30 AM - 9:30 AM',
        'jain': false,
      },
      'Lunch': {
        'items': 'Mix Veg Subji, Dal Tadka, Roti, Rice, Boondi Raita, Salad',
        'time': '12:30 PM - 2:30 PM',
        'jain': true,
      },
      'High Tea': {
        'items': 'Puff Pastry, Maskabun, Masala Chai',
        'time': '5:00 PM - 6:30 PM',
        'jain': false,
      },
      'Dinner': {
        'items':
            'Kathiyawadi Undhiyu / Ringan Bhartu, Bajra Rotla, Garlic Chutney, Buttermilk',
        'time': '7:30 PM - 9:30 PM',
        'jain': true,
      },
    },
    'Thursday': {
      'Breakfast': {
        'items': 'Upma, Coconut Chutney, Seasonal Fruits, Chai',
        'time': '7:30 AM - 9:30 AM',
        'jain': true,
      },
      'Lunch': {
        'items': 'Rajma Masala, Steamed Basmati Rice, Roti, Onion Salad, Curd',
        'time': '12:30 PM - 2:30 PM',
        'jain': true,
      },
      'High Tea': {
        'items': 'Methi Gota / Pakoda, Sweet Chutney, Tea',
        'time': '5:00 PM - 6:30 PM',
        'jain': false,
      },
      'Dinner': {
        'items':
            'Palak Paneer, Tawa Roti, Veg Biryani, Mirchi Ka Salan, Ice Cream',
        'time': '7:30 PM - 9:30 PM',
        'jain': true,
      },
    },
    'Friday': {
      'Breakfast': {
        'items': 'Methi Thepla, Chhunda, Curd, Masala Chai',
        'time': '7:30 AM - 9:30 AM',
        'jain': true,
      },
      'Lunch': {
        'items':
            'Bhindi Masala, Gujarati Dal, Phulka Roti, Steamed Rice, Buttermilk',
        'time': '12:30 PM - 2:30 PM',
        'jain': true,
      },
      'High Tea': {
        'items': 'Veg Sandwich / Toast, Coffee / Tea',
        'time': '5:00 PM - 6:30 PM',
        'jain': true,
      },
      'Dinner': {
        'items': 'Pav Bhaji (Jain & Regular), Pulao, Roasted Papad, Rasgulla',
        'time': '7:30 PM - 9:30 PM',
        'jain': true,
      },
    },
    'Saturday': {
      'Breakfast': {
        'items': 'Uttapam, Sambhar, Tomato Chutney, Chai / Milk',
        'time': '8:00 AM - 10:00 AM',
        'jain': true,
      },
      'Lunch': {
        'items': 'Dal Makhani, Butter Roti, Jeera Rice, Cucumber Salad, Chaas',
        'time': '12:30 PM - 2:30 PM',
        'jain': true,
      },
      'High Tea': {
        'items': 'Bhel Puri / Khakhra, Green Tea / Chai',
        'time': '5:00 PM - 6:30 PM',
        'jain': true,
      },
      'Dinner': {
        'items': 'Dum Aloo, Laccha Paratha, Veg Pulao, Moong Dal Halwa',
        'time': '7:30 PM - 9:30 PM',
        'jain': false,
      },
    },
    'Sunday': {
      'Breakfast': {
        'items': 'Special Sunday Puri Bhaji, Shrikhand, Hot Jalebi, Masala Tea',
        'time': '8:00 AM - 10:30 AM',
        'jain': true,
      },
      'Lunch': {
        'items':
            'Gujarati Special Thali (Farsan, 2 Subjis, Dal, Rice, Puri, Sweet)',
        'time': '12:30 PM - 3:00 PM',
        'jain': true,
      },
      'High Tea': {
        'items': 'Cookies & Dry Snacks, Chai / Filter Coffee',
        'time': '5:00 PM - 6:30 PM',
        'jain': true,
      },
      'Dinner': {
        'items': 'Special Veg Hakka Noodles, Manchurian / Khichdi Kadhi',
        'time': '7:30 PM - 9:30 PM',
        'jain': true,
      },
    },
  };

  @override
  Widget build(BuildContext context) {
    final t = context.tokens;
    final topInset = MediaQuery.paddingOf(context).top;
    final activeDay = _days[_selectedDayIndex];
    final dayMenu = _weeklyMenu[activeDay] ?? {};

    return Scaffold(
      backgroundColor: t.canvasBg,
      body: AppShellCanvas(
        child: Column(
          children: [
            AppGlassChromeBar(
              padding: EdgeInsets.fromLTRB(6, topInset + 4, 16, 8),
              child: Row(
                children: [
                  IconButton(
                    icon: Icon(Icons.arrow_back_rounded, color: t.foreground),
                    onPressed: () => Navigator.pop(context),
                  ),
                  const SizedBox(width: 4),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        Text(
                          'Weekly Tiffin & Meal Menu',
                          style: AppTypography.titleMedium(color: t.foreground),
                        ),
                        Text(
                          widget.pgName ?? 'Ahmedabad Verified Kitchens',
                          style: AppTypography.bodySmall(
                            color: t.fgMuted,
                          ).copyWith(fontSize: 10),
                        ),
                      ],
                    ),
                  ),
                ],
              ),
            ),
            Expanded(
              child: ListView(
                padding: EdgeInsets.fromLTRB(
                  16,
                  12,
                  16,
                  30 + MediaQuery.paddingOf(context).bottom,
                ),
                children: [
                  // 1. Kitchen Hygiene & Certified Banner
                  AppGlassCard(
                    tone: AppGlassCardTone.accent,
                    padding: EdgeInsets.all(t.cardPad),
                    child: Row(
                      children: [
                        Container(
                          padding: const EdgeInsets.all(10),
                          decoration: BoxDecoration(
                            color: t.palette.solidBg,
                            borderRadius: BorderRadius.circular(
                              t.controlRadius,
                            ),
                          ),
                          child: Icon(
                            Icons.restaurant_menu_rounded,
                            color: t.palette.solidText,
                            size: 22,
                          ),
                        ),
                        const SizedBox(width: 12),
                        Expanded(
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Row(
                                children: [
                                  Flexible(
                                    child: Text(
                                      'FSSAI Certified 4.8★ Kitchen',
                                      style: TextStyle(
                                        fontSize: 13,
                                        fontWeight: FontWeight.w700,
                                        color: t.foreground,
                                      ),
                                    ),
                                  ),
                                  const SizedBox(width: 6),
                                  Icon(
                                    Icons.verified_rounded,
                                    size: 14,
                                    color: t.success.fg,
                                  ),
                                ],
                              ),
                              const SizedBox(height: 2),
                              Text(
                                '100% Pure Veg with Dedicated Jain & Swaminarayan counters.',
                                style: AppTypography.bodySmall(
                                  color: t.fgMuted,
                                ),
                              ),
                            ],
                          ),
                        ),
                      ],
                    ),
                  ),
                  const SizedBox(height: 16),

                  // 2. Day Selector Chips
                  SingleChildScrollView(
                    scrollDirection: Axis.horizontal,
                    child: Row(
                      children: List.generate(_days.length, (idx) {
                        final isSelected = idx == _selectedDayIndex;
                        final day = _days[idx];
                        return Padding(
                          padding: const EdgeInsets.only(right: 8),
                          child: AppGlassControl(
                            isPill: true,
                            isSelected: isSelected,
                            padding: const EdgeInsets.symmetric(
                              horizontal: 14,
                              vertical: 8,
                            ),
                            onTap: () =>
                                setState(() => _selectedDayIndex = idx),
                            child: Text(
                              day,
                              style: TextStyle(
                                fontSize: 12,
                                fontWeight: FontWeight.w700,
                                color: isSelected ? t.palette.text : t.fgMuted,
                              ),
                            ),
                          ),
                        );
                      }),
                    ),
                  ),
                  const SizedBox(height: 18),

                  // 3. Meals List for Selected Day
                  for (final mealName in [
                    'Breakfast',
                    'Lunch',
                    'High Tea',
                    'Dinner',
                  ])
                    if (dayMenu.containsKey(mealName))
                      AppGlassCard(
                        margin: EdgeInsets.only(bottom: t.gridGap),
                        padding: EdgeInsets.all(t.cardPad),
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Row(
                              mainAxisAlignment: MainAxisAlignment.spaceBetween,
                              children: [
                                Row(
                                  children: [
                                    Icon(
                                      _getMealIcon(mealName),
                                      size: 18,
                                      color: t.palette.text,
                                    ),
                                    const SizedBox(width: 8),
                                    Text(
                                      mealName,
                                      style: AppTypography.titleMedium(
                                        color: t.foreground,
                                      ),
                                    ),
                                  ],
                                ),
                                Row(
                                  children: [
                                    if (dayMenu[mealName]['jain'] == true) ...[
                                      const AppStatusChip(
                                        label: 'JAIN AVAILABLE',
                                        tone: AppStatusTone.success,
                                      ),
                                      const SizedBox(width: 8),
                                    ],
                                    Text(
                                      dayMenu[mealName]['time'],
                                      style: AppTypography.monoLabel(
                                        color: t.fgMuted,
                                      ).copyWith(fontSize: 10),
                                    ),
                                  ],
                                ),
                              ],
                            ),
                            const SizedBox(height: 8),
                            Text(
                              dayMenu[mealName]['items'],
                              style: TextStyle(
                                fontSize: 13,
                                fontWeight: FontWeight.w500,
                                color: t.foreground,
                              ),
                            ),
                            const SizedBox(height: 10),
                            Divider(color: t.hairline),
                            const SizedBox(height: 6),
                            Row(
                              mainAxisAlignment: MainAxisAlignment.spaceBetween,
                              children: [
                                Text(
                                  'Attending this meal?',
                                  style: AppTypography.bodySmall(
                                    color: t.fgMuted,
                                  ),
                                ),
                                Row(
                                  children: [
                                    _buildRsvpChip(
                                      label: 'Yes',
                                      selected: _mealRsvp[mealName] == true,
                                      activeBg: t.success.bg,
                                      activeBorder: t.success.border,
                                      activeFg: t.success.fg,
                                      t: t,
                                      onTap: () => setState(
                                        () => _mealRsvp[mealName] = true,
                                      ),
                                    ),
                                    const SizedBox(width: 6),
                                    _buildRsvpChip(
                                      label: 'Skipping',
                                      selected: _mealRsvp[mealName] == false,
                                      activeBg: t.danger.bg,
                                      activeBorder: t.danger.border,
                                      activeFg: t.danger.fg,
                                      t: t,
                                      onTap: () => setState(
                                        () => _mealRsvp[mealName] = false,
                                      ),
                                    ),
                                  ],
                                ),
                              ],
                            ),
                          ],
                        ),
                      ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildRsvpChip({
    required String label,
    required bool selected,
    required Color activeBg,
    required Color activeBorder,
    required Color activeFg,
    required AppAppearanceTokens t,
    required VoidCallback onTap,
  }) {
    return GestureDetector(
      onTap: onTap,
      child: AnimatedContainer(
        duration: const Duration(milliseconds: 160),
        padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
        decoration: BoxDecoration(
          color: selected ? activeBg : t.surfaceControl,
          borderRadius: BorderRadius.circular(999),
          border: Border.all(color: selected ? activeBorder : t.borderStrong),
        ),
        child: Text(
          label,
          style: TextStyle(
            fontSize: 11,
            fontWeight: FontWeight.w700,
            color: selected ? activeFg : t.fgMuted,
          ),
        ),
      ),
    );
  }

  IconData _getMealIcon(String meal) {
    switch (meal) {
      case 'Breakfast':
        return Icons.wb_sunny_rounded;
      case 'Lunch':
        return Icons.soup_kitchen_rounded;
      case 'High Tea':
        return Icons.local_cafe_rounded;
      case 'Dinner':
        return Icons.nights_stay_rounded;
      default:
        return Icons.restaurant_rounded;
    }
  }
}
