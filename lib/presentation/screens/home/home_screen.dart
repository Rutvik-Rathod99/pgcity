import 'package:flutter/material.dart';
import 'package:pgcity/core/constants/app_colors.dart';
import 'package:pgcity/core/constants/app_typography.dart';
import 'package:pgcity/data/models/pg_model.dart';
import 'package:pgcity/presentation/controllers/app_state.dart';
import 'package:pgcity/presentation/widgets/appearance_quick_controls.dart';
import 'package:pgcity/presentation/widgets/city_selector_sheet.dart';
import 'package:pgcity/presentation/widgets/glass_ui.dart';
import 'package:pgcity/presentation/widgets/interactive_pg_map.dart';
import 'package:pgcity/presentation/widgets/notification_sheet.dart';
import 'package:pgcity/presentation/widgets/pg_preview_card.dart';
import 'package:pgcity/presentation/screens/ai_assistant/pg_ai_assistant_screen.dart';
import 'package:pgcity/presentation/screens/compare/pg_compare_screen.dart';
import 'package:pgcity/presentation/screens/food/tiffin_menu_screen.dart';
import 'package:pgcity/presentation/screens/pg_detail/pg_web_screen.dart';
import 'package:pgcity/presentation/screens/roommates/roommate_finder_screen.dart';
import 'package:pgcity/presentation/screens/safety/safety_center_modal.dart';

class HomeScreen extends StatefulWidget {
  final AppState appState;

  const HomeScreen({super.key, required this.appState});

  @override
  State<HomeScreen> createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen> {
  final TextEditingController _searchController = TextEditingController();

  @override
  void initState() {
    super.initState();
    _searchController.text = widget.appState.searchQuery;
  }

  @override
  void dispose() {
    _searchController.dispose();
    super.dispose();
  }

  void _openCitySelector() {
    showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      backgroundColor: Colors.transparent,
      builder: (_) => CitySelectorSheet(
        currentCity: widget.appState.currentCity,
        onSelectCity: (city) => widget.appState.setCity(city),
      ),
    );
  }

  void _openNotifications() {
    showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      backgroundColor: Colors.transparent,
      builder: (_) => NotificationSheet(
        notifications: widget.appState.notifications,
        onMarkAsRead: (id) => widget.appState.markNotificationAsRead(id),
        onMarkAllRead: () => widget.appState.markAllNotificationsAsRead(),
      ),
    );
  }

  void _navigateToPG(PGModel pg) {
    Navigator.push(
      context,
      MaterialPageRoute(
        builder: (_) => PGWebScreen(pg: pg, appState: widget.appState),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final state = widget.appState;
    final pgs = state.filteredPGs;
    final t = context.tokens;

    return Scaffold(
      backgroundColor: t.canvasBg,
      floatingActionButton: Container(
        width: 52,
        height: 52,
        decoration: BoxDecoration(
          shape: BoxShape.circle,
          gradient: t.colorTheme.gradient,
          boxShadow: [
            BoxShadow(
              color: t.colorTheme.primary.withValues(alpha: 0.36),
              blurRadius: 14,
              offset: const Offset(0, 5),
            ),
          ],
        ),
        child: Material(
          color: Colors.transparent,
          child: InkWell(
            borderRadius: BorderRadius.circular(26),
            onTap: () {
              Navigator.push(
                context,
                MaterialPageRoute(
                  builder: (_) => PGAiAssistantScreen(appState: state),
                ),
              );
            },
            child: const Center(
              child: Icon(
                Icons.auto_awesome_rounded,
                color: Colors.white,
                size: 22,
              ),
            ),
          ),
        ),
      ),
      body: AppShellCanvas(
        child: Column(
          children: [
            // 1. SchoolzOk Frosted Top Bar with Appearance Quick Controls
            AppGlassChromeBar(
              padding: EdgeInsets.fromLTRB(
                14,
                MediaQuery.of(context).padding.top + 8,
                12,
                10,
              ),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    children: [
                      // Brand Capsule Pill
                      Expanded(
                        child: Row(
                          children: [
                            Container(
                              width: 30,
                              height: 30,
                              decoration: BoxDecoration(
                                gradient: t.colorTheme.gradient,
                                borderRadius: BorderRadius.circular(
                                  t.controlRadius,
                                ),
                                boxShadow: [
                                  BoxShadow(
                                    color: t.colorTheme.primary.withValues(
                                      alpha: 0.25,
                                    ),
                                    blurRadius: 8,
                                    offset: const Offset(0, 2),
                                  ),
                                ],
                              ),
                              child: Center(
                                child: Transform.rotate(
                                  angle: -0.785398,
                                  child: Container(
                                    width: 12,
                                    height: 12,
                                    decoration: const BoxDecoration(
                                      color: Colors.white,
                                      borderRadius: BorderRadius.only(
                                        topLeft: Radius.circular(8),
                                        topRight: Radius.circular(8),
                                        bottomRight: Radius.circular(8),
                                      ),
                                    ),
                                  ),
                                ),
                              ),
                            ),
                            const SizedBox(width: 8),
                            Flexible(
                              child: Text(
                                'PGCity',
                                style: AppTypography.brand(color: t.foreground),
                                overflow: TextOverflow.ellipsis,
                              ),
                            ),
                            if (state.isAdminMode) ...[
                              const SizedBox(width: 6),
                              const AppStatusChip(
                                label: 'ADMIN',
                                tone: AppStatusTone.primary,
                              ),
                            ],
                          ],
                        ),
                      ),

                      // SchoolzOk Quick Palette + Light/Dark/System Switcher
                      AppearanceQuickControls(appState: state),
                      const SizedBox(width: 6),

                      // View Mode Toggle Pill (Map / List)
                      Tooltip(
                        message: state.isMapView
                            ? state.tr('view_list')
                            : state.tr('view_map'),
                        child: AppGlassControl(
                          isPill: true,
                          padding: const EdgeInsets.all(7),
                          onTap: () => state.toggleViewMode(),
                          child: Icon(
                            state.isMapView
                                ? Icons.format_list_bulleted_rounded
                                : Icons.map_rounded,
                            color: t.foreground,
                            size: 16,
                          ),
                        ),
                      ),
                      const SizedBox(width: 6),

                      // Notification Bell Pill with Badge
                      Stack(
                        clipBehavior: Clip.none,
                        children: [
                          AppGlassControl(
                            isPill: true,
                            padding: const EdgeInsets.all(7),
                            onTap: _openNotifications,
                            child: Icon(
                              Icons.notifications_none_rounded,
                              size: 16,
                              color: t.foreground,
                            ),
                          ),
                          if (state.unreadNotificationsCount > 0)
                            Positioned(
                              right: -2,
                              top: -2,
                              child: Container(
                                padding: const EdgeInsets.all(4),
                                decoration: BoxDecoration(
                                  color: t.palette.solidBg,
                                  shape: BoxShape.circle,
                                ),
                                child: Text(
                                  '${state.unreadNotificationsCount}',
                                  style: AppTypography.monoBadge(
                                    color: t.palette.solidText,
                                  ).copyWith(fontSize: 8),
                                ),
                              ),
                            ),
                        ],
                      ),
                    ],
                  ),
                  const SizedBox(height: 8),

                  // City Selector Row
                  GestureDetector(
                    onTap: _openCitySelector,
                    behavior: HitTestBehavior.opaque,
                    child: Row(
                      children: [
                        Icon(
                          Icons.location_on_rounded,
                          size: 14,
                          color: t.palette.text,
                        ),
                        const SizedBox(width: 4),
                        Flexible(
                          child: Text(
                            state.currentCity,
                            style: AppTypography.bodySmall(color: t.fgMuted),
                            overflow: TextOverflow.ellipsis,
                          ),
                        ),
                        const SizedBox(width: 6),
                        Text(
                          'Change',
                          style: AppTypography.button(
                            color: t.palette.text,
                          ).copyWith(fontSize: 11.5),
                        ),
                        const SizedBox(width: 10),
                        Text(
                          '· ${pgs.length} PGs',
                          style: AppTypography.monoLabel(
                            color: t.fgSubtle,
                          ).copyWith(fontSize: 10.5),
                        ),
                      ],
                    ),
                  ),
                ],
              ),
            ),

            const SizedBox(height: 10),

            // 2. Frosted Search Bar
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: 16),
              child: Container(
                decoration: BoxDecoration(
                  color: t.surfaceControl,
                  borderRadius: BorderRadius.circular(t.controlRadius),
                  border: Border.all(
                    color: t.isGlass ? t.borderStrong : t.border,
                  ),
                  boxShadow: t.cardShadows,
                ),
                child: TextField(
                  controller: _searchController,
                  onChanged: (val) => state.setSearchQuery(val),
                  style: AppTypography.bodyMedium(
                    color: t.foreground,
                  ).copyWith(fontWeight: FontWeight.w500),
                  decoration: InputDecoration(
                    hintText: state.tr('search_hint'),
                    hintStyle: AppTypography.bodySmall(color: t.fgMuted),
                    filled: false,
                    prefixIcon: Icon(
                      Icons.search_rounded,
                      color: t.fgMuted,
                      size: 19,
                    ),
                    suffixIcon: _searchController.text.isNotEmpty
                        ? IconButton(
                            icon: Icon(
                              Icons.close_rounded,
                              size: 16,
                              color: t.fgMuted,
                            ),
                            onPressed: () {
                              _searchController.clear();
                              state.setSearchQuery('');
                            },
                          )
                        : null,
                    border: InputBorder.none,
                    enabledBorder: InputBorder.none,
                    focusedBorder: InputBorder.none,
                    contentPadding: const EdgeInsets.symmetric(
                      horizontal: 12,
                      vertical: 11,
                    ),
                  ),
                ),
              ),
            ),
            const SizedBox(height: 10),

            // 3. Horizontal Frosted Filter & Quick Action Pills
            SingleChildScrollView(
              scrollDirection: Axis.horizontal,
              padding: const EdgeInsets.symmetric(horizontal: 16),
              child: Row(
                children: [
                  _buildFilterChip(
                    label: state.tr('filter_all'),
                    isSelected:
                        state.genderFilter == GenderFilter.all &&
                        state.priceFilter == PriceFilter.all,
                    onTap: () => state.clearFilters(),
                  ),
                  const SizedBox(width: 6),
                  _buildFilterChip(
                    label: state.tr('filter_girls'),
                    isSelected: state.genderFilter == GenderFilter.girls,
                    onTap: () => state.setGenderFilter(
                      state.genderFilter == GenderFilter.girls
                          ? GenderFilter.all
                          : GenderFilter.girls,
                    ),
                  ),
                  const SizedBox(width: 6),
                  _buildFilterChip(
                    label: state.tr('filter_boys'),
                    isSelected: state.genderFilter == GenderFilter.boys,
                    onTap: () => state.setGenderFilter(
                      state.genderFilter == GenderFilter.boys
                          ? GenderFilter.all
                          : GenderFilter.boys,
                    ),
                  ),
                  const SizedBox(width: 6),
                  _buildFilterChip(
                    label: state.tr('filter_under_10k'),
                    isSelected: state.priceFilter == PriceFilter.under10k,
                    onTap: () => state.setPriceFilter(
                      state.priceFilter == PriceFilter.under10k
                          ? PriceFilter.all
                          : PriceFilter.under10k,
                    ),
                  ),
                  const SizedBox(width: 6),
                  _buildFilterChip(
                    label: state.tr('filter_above_10k'),
                    isSelected: state.priceFilter == PriceFilter.above10k,
                    onTap: () => state.setPriceFilter(
                      state.priceFilter == PriceFilter.above10k
                          ? PriceFilter.all
                          : PriceFilter.above10k,
                    ),
                  ),
                  const SizedBox(width: 8),

                  // Quick Ecosystem Action Pills
                  _buildQuickActionPill(
                    icon: Icons.auto_awesome_rounded,
                    label: state.tr('ai_assistant'),
                    fg: t.palette.solidText,
                    bg: t.palette.solidBg,
                    border: t.palette.solidBg,
                    onTap: () {
                      Navigator.push(
                        context,
                        MaterialPageRoute(
                          builder: (_) => PGAiAssistantScreen(appState: state),
                        ),
                      );
                    },
                  ),
                  const SizedBox(width: 6),
                  _buildQuickActionPill(
                    icon: Icons.people_alt_rounded,
                    label: state.tr('find_roommates'),
                    fg: t.info.fg,
                    bg: t.info.bg,
                    border: t.info.border,
                    onTap: () {
                      Navigator.push(
                        context,
                        MaterialPageRoute(
                          builder: (_) => RoommateFinderScreen(appState: state),
                        ),
                      );
                    },
                  ),
                  const SizedBox(width: 6),
                  _buildQuickActionPill(
                    icon: Icons.restaurant_menu_rounded,
                    label: state.tr('tiffin_menu'),
                    fg: t.warning.fg,
                    bg: t.warning.bg,
                    border: t.warning.border,
                    onTap: () {
                      Navigator.push(
                        context,
                        MaterialPageRoute(
                          builder: (_) => TiffinMenuScreen(appState: state),
                        ),
                      );
                    },
                  ),
                  const SizedBox(width: 6),
                  _buildQuickActionPill(
                    icon: Icons.shield_rounded,
                    label: state.tr('safety_sos'),
                    fg: t.danger.fg,
                    bg: t.danger.bg,
                    border: t.danger.border,
                    onTap: () {
                      showModalBottomSheet(
                        context: context,
                        isScrollControlled: true,
                        backgroundColor: Colors.transparent,
                        builder: (_) => SafetyCenterModal(appState: state),
                      );
                    },
                  ),
                ],
              ),
            ),
            const SizedBox(height: 10),

            // 4. Compare Floating Glass Dock
            if (state.comparePGIds.isNotEmpty)
              Padding(
                padding: const EdgeInsets.fromLTRB(16, 0, 16, 8),
                child: AppGlassCard(
                  tone: AppGlassCardTone.accent,
                  padding: const EdgeInsets.symmetric(
                    horizontal: 14,
                    vertical: 10,
                  ),
                  child: Row(
                    children: [
                      Icon(
                        Icons.compare_arrows_rounded,
                        color: t.palette.text,
                        size: 20,
                      ),
                      const SizedBox(width: 10),
                      Expanded(
                        child: Text(
                          '${state.comparePGIds.length}/3 PGs ready to compare',
                          style: AppTypography.titleSmall(
                            color: t.foreground,
                          ).copyWith(fontSize: 12),
                        ),
                      ),
                      AppGlassButton(
                        label: 'Compare Now',
                        isCompact: true,
                        onPressed: () {
                          Navigator.push(
                            context,
                            MaterialPageRoute(
                              builder: (_) => PGCompareScreen(appState: state),
                            ),
                          );
                        },
                      ),
                    ],
                  ),
                ),
              ),

            // 5. Main Content: Map or List View
            Expanded(
              child: pgs.isEmpty
                  ? _buildEmptyState(state)
                  : (state.isMapView
                        ? _buildMapView(state, pgs)
                        : _buildListView(state, pgs)),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildFilterChip({
    required String label,
    required bool isSelected,
    required VoidCallback onTap,
  }) {
    final t = context.tokens;
    return AppGlassControl(
      isPill: true,
      isSelected: isSelected,
      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 7),
      onTap: onTap,
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          if (isSelected) ...[
            Icon(Icons.check_rounded, size: 13, color: t.palette.text),
            const SizedBox(width: 4),
          ],
          Text(
            label,
            style:
                AppTypography.bodySmall(
                  color: isSelected ? t.foreground : t.fgMuted,
                ).copyWith(
                  fontSize: 12,
                  fontWeight: isSelected ? FontWeight.w700 : FontWeight.w600,
                ),
          ),
        ],
      ),
    );
  }

  Widget _buildQuickActionPill({
    required IconData icon,
    required String label,
    required Color fg,
    required Color bg,
    required Color border,
    required VoidCallback onTap,
  }) {
    return Material(
      color: Colors.transparent,
      child: InkWell(
        onTap: onTap,
        borderRadius: BorderRadius.circular(999),
        child: Container(
          padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 7),
          decoration: BoxDecoration(
            color: bg,
            borderRadius: BorderRadius.circular(999),
            border: Border.all(color: border),
          ),
          child: Row(
            mainAxisSize: MainAxisSize.min,
            children: [
              Icon(icon, size: 13, color: fg),
              const SizedBox(width: 5),
              Text(
                label,
                style: AppTypography.bodySmall(
                  color: fg,
                ).copyWith(fontSize: 12, fontWeight: FontWeight.w700),
              ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildMapView(AppState state, List<PGModel> pgs) {
    final t = context.tokens;

    return Container(
      margin: const EdgeInsets.fromLTRB(12, 0, 12, 12),
      decoration: BoxDecoration(
        color: t.surface,
        borderRadius: BorderRadius.circular(t.cardRadius),
        border: Border.all(color: t.border),
        boxShadow: t.cardShadows,
      ),
      clipBehavior: Clip.antiAlias,
      child: Stack(
        children: [
          Positioned.fill(
            child: InteractivePGMap(
              pgs: pgs,
              selectedPG: state.selectedPG,
              onSelectPG: (pg) => state.selectPG(pg),
            ),
          ),
          if (state.selectedPG != null)
            Positioned(
              left: 12,
              right: 12,
              bottom: 12,
              child: PGPreviewCard(
                pg: state.selectedPG!,
                isLiked: state.isPGLiked(state.selectedPG!.id),
                onToggleLike: () => state.toggleLike(state.selectedPG!.id),
                onTap: () => _navigateToPG(state.selectedPG!),
              ),
            ),
        ],
      ),
    );
  }

  Widget _buildListView(AppState state, List<PGModel> pgs) {
    final t = context.tokens;

    return ListView.separated(
      padding: EdgeInsets.fromLTRB(16, 4, 16, 24 + t.pageGap),
      itemCount: pgs.length,
      separatorBuilder: (_, _) => SizedBox(height: t.gridGap),
      itemBuilder: (context, index) {
        final pg = pgs[index];
        final isLiked = state.isPGLiked(pg.id);
        final isCompared = state.isCompared(pg.id);

        return PGPreviewCard(
          pg: pg,
          isLiked: isLiked,
          onToggleLike: () => state.toggleLike(pg.id),
          isCompared: isCompared,
          onToggleCompare: () {
            final added = state.toggleCompare(pg.id);
            if (!added && !isCompared) {
              ScaffoldMessenger.of(context).showSnackBar(
                SnackBar(
                  content: const Text(
                    'You can compare a maximum of 3 PGs at a time.',
                  ),
                  backgroundColor: t.danger.fg,
                ),
              );
            }
          },
          onTap: () => _navigateToPG(pg),
        );
      },
    );
  }

  Widget _buildEmptyState(AppState state) {
    final t = context.tokens;

    return Center(
      child: Padding(
        padding: const EdgeInsets.all(24),
        child: AppGlassCard(
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              Container(
                width: 60,
                height: 60,
                decoration: BoxDecoration(
                  color: t.palette.softBg,
                  shape: BoxShape.circle,
                  border: Border.all(color: t.palette.softBorder),
                ),
                child: Icon(
                  Icons.search_off_rounded,
                  size: 28,
                  color: t.palette.text,
                ),
              ),
              const SizedBox(height: 16),
              Text(
                state.tr('no_pgs_found'),
                style: AppTypography.displaySmall(color: t.foreground),
                textAlign: TextAlign.center,
              ),
              const SizedBox(height: 6),
              Text(
                state.tr('try_adjusting_filters'),
                style: AppTypography.bodyMedium(color: t.fgMuted),
                textAlign: TextAlign.center,
              ),
              const SizedBox(height: 16),
              AppGlassButton(
                label: state.tr('clear_filters'),
                icon: Icons.filter_alt_off_rounded,
                onPressed: () {
                  _searchController.clear();
                  state.clearFilters();
                },
              ),
            ],
          ),
        ),
      ),
    );
  }
}
