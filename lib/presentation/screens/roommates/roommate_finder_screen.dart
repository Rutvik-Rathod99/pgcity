import 'package:flutter/material.dart';
import 'package:intl/intl.dart';
import 'package:pgcity/core/constants/app_typography.dart';
import 'package:pgcity/core/theme/appearance_tokens.dart';
import 'package:pgcity/core/utils/currency_formatter.dart';
import 'package:pgcity/data/models/roommate_model.dart';
import 'package:pgcity/presentation/controllers/app_state.dart';
import 'package:pgcity/presentation/widgets/glass_ui.dart';

class RoommateFinderScreen extends StatefulWidget {
  final AppState appState;

  const RoommateFinderScreen({super.key, required this.appState});

  @override
  State<RoommateFinderScreen> createState() => _RoommateFinderScreenState();
}

class _RoommateFinderScreenState extends State<RoommateFinderScreen> {
  String _searchQuery = '';
  String _selectedGender = 'All';
  FoodHabit? _selectedFoodHabit;
  SleepHabit? _selectedSleepHabit;

  List<RoommateModel> get _filteredRoommates {
    return widget.appState.roommates.where((rm) {
      if (_selectedGender != 'All' && rm.gender != _selectedGender) {
        return false;
      }
      if (_selectedFoodHabit != null && rm.foodHabit != _selectedFoodHabit) {
        return false;
      }
      if (_selectedSleepHabit != null && rm.sleepHabit != _selectedSleepHabit) {
        return false;
      }

      if (_searchQuery.isNotEmpty) {
        final q = _searchQuery.toLowerCase();
        final match =
            rm.fullName.toLowerCase().contains(q) ||
            rm.collegeOrCompany.toLowerCase().contains(q) ||
            rm.targetLocality.toLowerCase().contains(q) ||
            rm.bio.toLowerCase().contains(q);
        if (!match) {
          return false;
        }
      }
      return true;
    }).toList();
  }

  void _openPostProfileSheet() {
    final nameCtrl = TextEditingController();
    final ageCtrl = TextEditingController(text: '21');
    final collegeCtrl = TextEditingController();
    final localityCtrl = TextEditingController(text: 'Navrangpura');
    final budgetCtrl = TextEditingController(text: '10000');
    final contactCtrl = TextEditingController(text: '+91 ');
    final bioCtrl = TextEditingController();
    String gender = 'Male';
    FoodHabit food = FoodHabit.pureVeg;
    SleepHabit sleep = SleepHabit.nightOwl;

    showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      backgroundColor: Colors.transparent,
      builder: (ctx) => StatefulBuilder(
        builder: (context, setSheetState) {
          final t = context.tokens;

          return AppGlassModalSheet(
            maxHeightFraction: 0.88,
            padding: EdgeInsets.fromLTRB(
              20,
              4,
              20,
              MediaQuery.of(context).viewInsets.bottom + 20,
            ),
            child: ListView(
              shrinkWrap: true,
              children: [
                const AppSheetDragHandle(),
                const SizedBox(height: 8),
                Text(
                  'Post Your Flatmate Profile',
                  style: AppTypography.displaySmall(color: t.foreground),
                ),
                const SizedBox(height: 4),
                Text(
                  'Connect with verified students and professionals in Ahmedabad.',
                  style: AppTypography.bodySmall(color: t.fgMuted),
                ),
                const SizedBox(height: 16),

                // Full Name
                Text(
                  'Your Full Name',
                  style: AppTypography.monoLabel(color: t.fgMuted),
                ),
                const SizedBox(height: 4),
                TextField(
                  controller: nameCtrl,
                  style: TextStyle(color: t.foreground),
                  decoration: const InputDecoration(
                    hintText: 'e.g. Shreyas Patel',
                  ),
                ),
                const SizedBox(height: 12),

                // Gender & Age
                Row(
                  children: [
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            'Gender',
                            style: AppTypography.monoLabel(color: t.fgMuted),
                          ),
                          const SizedBox(height: 6),
                          Wrap(
                            spacing: 6,
                            children: ['Male', 'Female'].map((g) {
                              final selected = gender == g;
                              return AppGlassControl(
                                isPill: true,
                                isSelected: selected,
                                padding: const EdgeInsets.symmetric(
                                  horizontal: 12,
                                  vertical: 7,
                                ),
                                onTap: () => setSheetState(() => gender = g),
                                child: Text(
                                  g,
                                  style: TextStyle(
                                    fontSize: 12,
                                    fontWeight: FontWeight.w600,
                                    color: selected
                                        ? t.palette.text
                                        : t.fgMuted,
                                  ),
                                ),
                              );
                            }).toList(),
                          ),
                        ],
                      ),
                    ),
                    const SizedBox(width: 12),
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            'Age',
                            style: AppTypography.monoLabel(color: t.fgMuted),
                          ),
                          const SizedBox(height: 4),
                          TextField(
                            controller: ageCtrl,
                            keyboardType: TextInputType.number,
                            style: TextStyle(color: t.foreground),
                          ),
                        ],
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 12),

                // College or Workplace
                Text(
                  'College / Workplace',
                  style: AppTypography.monoLabel(color: t.fgMuted),
                ),
                const SizedBox(height: 4),
                TextField(
                  controller: collegeCtrl,
                  style: TextStyle(color: t.foreground),
                  decoration: const InputDecoration(
                    hintText: 'e.g. CEPT University, Nirma, TCS',
                  ),
                ),
                const SizedBox(height: 12),

                // Target Locality & Max Budget
                Row(
                  children: [
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            'Target Area',
                            style: AppTypography.monoLabel(color: t.fgMuted),
                          ),
                          const SizedBox(height: 4),
                          TextField(
                            controller: localityCtrl,
                            style: TextStyle(color: t.foreground),
                            decoration: const InputDecoration(
                              hintText: 'Navrangpura',
                            ),
                          ),
                        ],
                      ),
                    ),
                    const SizedBox(width: 12),
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            'Max Budget (₹/mo)',
                            style: AppTypography.monoLabel(color: t.fgMuted),
                          ),
                          const SizedBox(height: 4),
                          TextField(
                            controller: budgetCtrl,
                            keyboardType: TextInputType.number,
                            style: TextStyle(color: t.foreground),
                          ),
                        ],
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 12),

                // Food Habit
                Text(
                  'Food Preference',
                  style: AppTypography.monoLabel(color: t.fgMuted),
                ),
                const SizedBox(height: 6),
                Wrap(
                  spacing: 6,
                  runSpacing: 6,
                  children: FoodHabit.values.map((f) {
                    final selected = food == f;
                    return AppGlassControl(
                      isPill: true,
                      isSelected: selected,
                      padding: const EdgeInsets.symmetric(
                        horizontal: 12,
                        vertical: 7,
                      ),
                      onTap: () => setSheetState(() => food = f),
                      child: Text(
                        _foodLabel(f),
                        style: TextStyle(
                          fontSize: 12,
                          fontWeight: FontWeight.w600,
                          color: selected ? t.palette.text : t.fgMuted,
                        ),
                      ),
                    );
                  }).toList(),
                ),
                const SizedBox(height: 12),

                // Bio
                Text(
                  'About You (Habits, Preferences)',
                  style: AppTypography.monoLabel(color: t.fgMuted),
                ),
                const SizedBox(height: 4),
                TextField(
                  controller: bioCtrl,
                  maxLines: 2,
                  style: TextStyle(color: t.foreground),
                  decoration: const InputDecoration(
                    hintText:
                        'e.g. Studying for exams, looking for clean flatmate.',
                  ),
                ),
                const SizedBox(height: 12),

                // Contact
                Text(
                  'WhatsApp Contact',
                  style: AppTypography.monoLabel(color: t.fgMuted),
                ),
                const SizedBox(height: 4),
                TextField(
                  controller: contactCtrl,
                  keyboardType: TextInputType.phone,
                  style: TextStyle(color: t.foreground),
                ),
                const SizedBox(height: 20),

                // Submit Button
                AppGlassButton(
                  label: 'Post Profile',
                  expand: true,
                  onPressed: () {
                    if (nameCtrl.text.trim().isEmpty) return;
                    final profile = RoommateModel(
                      id: 'rm_${DateTime.now().millisecondsSinceEpoch}',
                      fullName: nameCtrl.text.trim(),
                      gender: gender,
                      age: int.tryParse(ageCtrl.text) ?? 21,
                      collegeOrCompany: collegeCtrl.text.trim().isNotEmpty
                          ? collegeCtrl.text.trim()
                          : 'Ahmedabad University',
                      targetLocality: localityCtrl.text.trim().isNotEmpty
                          ? localityCtrl.text.trim()
                          : 'Navrangpura',
                      budgetMax: double.tryParse(budgetCtrl.text) ?? 10000,
                      foodHabit: food,
                      sleepHabit: sleep,
                      bio: bioCtrl.text.trim().isNotEmpty
                          ? bioCtrl.text.trim()
                          : 'Looking for friendly roommate.',
                      contactNumber: contactCtrl.text.trim(),
                      avatarUrl:
                          'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=400&q=80',
                      postedAt: DateTime.now(),
                    );

                    widget.appState.addRoommateProfile(profile);
                    Navigator.pop(ctx);
                    ScaffoldMessenger.of(context).showSnackBar(
                      const SnackBar(
                        content: Text('Roommate profile posted successfully!'),
                      ),
                    );
                  },
                ),
              ],
            ),
          );
        },
      ),
    );
  }

  String _foodLabel(FoodHabit f) {
    return switch (f) {
      FoodHabit.pureVeg => 'Pure Veg',
      FoodHabit.jain => 'Jain',
      FoodHabit.vegEgg => 'Veg+Egg',
      FoodHabit.nonVeg => 'Non-Veg',
    };
  }

  @override
  Widget build(BuildContext context) {
    final t = context.tokens;
    final topInset = MediaQuery.paddingOf(context).top;
    final roommates = _filteredRoommates;

    return Scaffold(
      backgroundColor: t.canvasBg,
      body: AppShellCanvas(
        child: Column(
          children: [
            AppGlassChromeBar(
              padding: EdgeInsets.fromLTRB(6, topInset + 4, 8, 8),
              child: Row(
                children: [
                  IconButton(
                    icon: Icon(Icons.arrow_back_rounded, color: t.foreground),
                    onPressed: () => Navigator.pop(context),
                  ),
                  const SizedBox(width: 4),
                  Expanded(
                    child: Text(
                      'Roommate Matcher',
                      style: AppTypography.titleMedium(color: t.foreground),
                    ),
                  ),
                  IconButton(
                    icon: Icon(
                      Icons.person_add_alt_1_rounded,
                      color: t.palette.text,
                    ),
                    tooltip: 'Post Profile',
                    onPressed: _openPostProfileSheet,
                  ),
                ],
              ),
            ),

            // Search & Filters Header
            Padding(
              padding: const EdgeInsets.fromLTRB(16, 12, 16, 10),
              child: Column(
                children: [
                  // Search Input
                  Container(
                    decoration: BoxDecoration(
                      color: t.surfaceControl,
                      borderRadius: BorderRadius.circular(t.controlRadius),
                      border: Border.all(color: t.borderStrong),
                    ),
                    child: TextField(
                      onChanged: (v) => setState(() => _searchQuery = v),
                      style: TextStyle(fontSize: 13, color: t.foreground),
                      decoration: InputDecoration(
                        hintText: 'Search college, locality or name...',
                        hintStyle: AppTypography.bodySmall(color: t.fgSubtle),
                        prefixIcon: Icon(
                          Icons.search_rounded,
                          size: 18,
                          color: t.fgMuted,
                        ),
                        border: InputBorder.none,
                        contentPadding: const EdgeInsets.symmetric(
                          vertical: 11,
                        ),
                      ),
                    ),
                  ),
                  const SizedBox(height: 10),

                  // Quick Filter Chips
                  SingleChildScrollView(
                    scrollDirection: Axis.horizontal,
                    child: Row(
                      children: [
                        for (final g in ['All', 'Male', 'Female'])
                          Padding(
                            padding: const EdgeInsets.only(right: 6),
                            child: AppGlassControl(
                              isPill: true,
                              isSelected: _selectedGender == g,
                              padding: const EdgeInsets.symmetric(
                                horizontal: 12,
                                vertical: 7,
                              ),
                              onTap: () => setState(() => _selectedGender = g),
                              child: Text(
                                g,
                                style: TextStyle(
                                  fontSize: 12,
                                  fontWeight: FontWeight.w600,
                                  color: _selectedGender == g
                                      ? t.palette.text
                                      : t.fgMuted,
                                ),
                              ),
                            ),
                          ),
                        const SizedBox(width: 6),
                        for (final f in FoodHabit.values)
                          Padding(
                            padding: const EdgeInsets.only(right: 6),
                            child: AppGlassControl(
                              isPill: true,
                              isSelected: _selectedFoodHabit == f,
                              padding: const EdgeInsets.symmetric(
                                horizontal: 12,
                                vertical: 7,
                              ),
                              onTap: () => setState(
                                () => _selectedFoodHabit =
                                    _selectedFoodHabit == f ? null : f,
                              ),
                              child: Text(
                                _foodLabel(f),
                                style: TextStyle(
                                  fontSize: 12,
                                  fontWeight: FontWeight.w600,
                                  color: _selectedFoodHabit == f
                                      ? t.palette.text
                                      : t.fgMuted,
                                ),
                              ),
                            ),
                          ),
                      ],
                    ),
                  ),
                ],
              ),
            ),

            // Roommate Cards List
            Expanded(
              child: roommates.isEmpty
                  ? Center(
                      child: Padding(
                        padding: const EdgeInsets.all(24),
                        child: AppGlassCard(
                          padding: const EdgeInsets.all(24),
                          child: Column(
                            mainAxisSize: MainAxisSize.min,
                            children: [
                              Icon(
                                Icons.people_outline_rounded,
                                size: 48,
                                color: t.fgSubtle,
                              ),
                              const SizedBox(height: 12),
                              Text(
                                'No matching roommates found',
                                style: AppTypography.titleSmall(
                                  color: t.foreground,
                                ),
                              ),
                              const SizedBox(height: 4),
                              Text(
                                'Try adjusting your search filter or budget.',
                                style: AppTypography.bodySmall(
                                  color: t.fgMuted,
                                ),
                              ),
                            ],
                          ),
                        ),
                      ),
                    )
                  : ListView.separated(
                      padding: EdgeInsets.fromLTRB(
                        16,
                        6,
                        16,
                        84 + MediaQuery.paddingOf(context).bottom,
                      ),
                      itemCount: roommates.length,
                      separatorBuilder: (_, _) => SizedBox(height: t.gridGap),
                      itemBuilder: (context, index) {
                        final rm = roommates[index];
                        return _buildRoommateCard(context, rm, t);
                      },
                    ),
            ),
          ],
        ),
      ),
      floatingActionButton: FloatingActionButton.extended(
        onPressed: _openPostProfileSheet,
        backgroundColor: t.palette.solidBg,
        foregroundColor: t.palette.solidText,
        icon: const Icon(Icons.add_rounded),
        label: const Text('Post Profile'),
      ),
    );
  }

  Widget _buildRoommateCard(
    BuildContext context,
    RoommateModel rm,
    AppAppearanceTokens t,
  ) {
    return AppGlassCard(
      padding: EdgeInsets.all(t.cardPad),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              ClipRRect(
                borderRadius: BorderRadius.circular(12),
                child: Image.network(
                  rm.avatarUrl,
                  width: 54,
                  height: 54,
                  fit: BoxFit.cover,
                  errorBuilder: (_, _, _) => Container(
                    width: 54,
                    height: 54,
                    color: t.palette.softBg,
                    child: Icon(Icons.person_rounded, color: t.palette.text),
                  ),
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
                            '${rm.fullName}, ${rm.age}',
                            style: AppTypography.titleMedium(
                              color: t.foreground,
                            ),
                            overflow: TextOverflow.ellipsis,
                          ),
                        ),
                        if (rm.isVerifiedStudent) ...[
                          const SizedBox(width: 6),
                          Icon(
                            Icons.verified_rounded,
                            size: 16,
                            color: t.success.fg,
                          ),
                        ],
                      ],
                    ),
                    Text(
                      rm.collegeOrCompany,
                      style: AppTypography.bodySmall(color: t.fgMuted),
                      overflow: TextOverflow.ellipsis,
                    ),
                    Text(
                      'Seeking PG in ${rm.targetLocality}',
                      style: AppTypography.monoBadge(
                        color: t.palette.text,
                      ).copyWith(fontSize: 9),
                      overflow: TextOverflow.ellipsis,
                    ),
                  ],
                ),
              ),
              Column(
                crossAxisAlignment: CrossAxisAlignment.end,
                children: [
                  Text(
                    CurrencyFormatter.format(rm.budgetMax),
                    style: AppTypography.monoPrice(
                      color: t.palette.text,
                    ).copyWith(fontSize: 13),
                  ),
                  Text(
                    'max/mo',
                    style: AppTypography.bodySmall(
                      color: t.fgSubtle,
                    ).copyWith(fontSize: 9),
                  ),
                ],
              ),
            ],
          ),
          const SizedBox(height: 10),

          // Lifestyle tags
          Wrap(
            spacing: 6,
            runSpacing: 4,
            children: [
              _buildTag(rm.foodHabitLabel, Icons.restaurant_rounded, t),
              _buildTag(rm.sleepHabitLabel, Icons.bedtime_rounded, t),
              _buildTag(rm.gender, Icons.person_outline_rounded, t),
            ],
          ),
          const SizedBox(height: 8),

          Text(
            rm.bio,
            style: AppTypography.bodySmall(color: t.foreground),
            maxLines: 3,
            overflow: TextOverflow.ellipsis,
          ),
          const SizedBox(height: 12),
          Divider(color: t.hairline),

          // Connect actions
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Text(
                'Posted ${DateFormat('dd MMM').format(rm.postedAt)}',
                style: AppTypography.monoLabel(
                  color: t.fgMuted,
                ).copyWith(fontSize: 9.5),
              ),
              AppGlassButton(
                label: 'Connect',
                icon: Icons.chat_bubble_outline_rounded,
                variant: AppButtonVariant.bordered,
                isCompact: true,
                onPressed: () {
                  ScaffoldMessenger.of(context).showSnackBar(
                    SnackBar(
                      content: Text(
                        'Connecting to ${rm.fullName} via WhatsApp (${rm.contactNumber})',
                      ),
                    ),
                  );
                },
              ),
            ],
          ),
        ],
      ),
    );
  }

  Widget _buildTag(String text, IconData icon, AppAppearanceTokens t) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 9, vertical: 4),
      decoration: BoxDecoration(
        color: t.surfaceSubtle,
        borderRadius: BorderRadius.circular(8),
        border: Border.all(color: t.hairline),
      ),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          Icon(icon, size: 12, color: t.palette.text),
          const SizedBox(width: 5),
          Text(
            text,
            style: TextStyle(
              fontSize: 10,
              fontWeight: FontWeight.w600,
              color: t.foreground,
            ),
          ),
        ],
      ),
    );
  }
}
