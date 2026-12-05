import 'package:flutter/material.dart';
import 'package:pgcity/core/constants/app_typography.dart';
import 'package:pgcity/core/theme/appearance_tokens.dart';
import 'package:pgcity/core/utils/currency_formatter.dart';
import 'package:pgcity/data/models/pg_model.dart';
import 'package:pgcity/presentation/controllers/app_state.dart';
import 'package:pgcity/presentation/screens/pg_detail/pg_web_screen.dart';
import 'package:pgcity/presentation/widgets/glass_ui.dart';

class PGCompareScreen extends StatelessWidget {
  final AppState appState;

  const PGCompareScreen({super.key, required this.appState});

  @override
  Widget build(BuildContext context) {
    final t = context.tokens;
    final topInset = MediaQuery.paddingOf(context).top;
    final pgs = appState.comparedPGs;

    return Scaffold(
      backgroundColor: t.canvasBg,
      body: AppShellCanvas(
        child: Column(
          children: [
            AppGlassChromeBar(
              padding: EdgeInsets.fromLTRB(6, topInset + 4, 12, 8),
              child: Row(
                children: [
                  IconButton(
                    icon: Icon(Icons.arrow_back_rounded, color: t.foreground),
                    onPressed: () => Navigator.pop(context),
                  ),
                  const SizedBox(width: 4),
                  Expanded(
                    child: Text(
                      'Compare PGs (${pgs.length}/3)',
                      style: AppTypography.titleMedium(color: t.foreground),
                    ),
                  ),
                  if (pgs.isNotEmpty)
                    AppGlassButton(
                      label: 'Clear All',
                      variant: AppButtonVariant.light,
                      tone: AppButtonTone.danger,
                      isCompact: true,
                      onPressed: () {
                        appState.clearCompare();
                        Navigator.pop(context);
                      },
                    ),
                ],
              ),
            ),
            Expanded(
              child: pgs.isEmpty
                  ? _buildEmptyState(context, t)
                  : SingleChildScrollView(
                      padding: EdgeInsets.fromLTRB(
                        16,
                        12,
                        16,
                        30 + MediaQuery.paddingOf(context).bottom,
                      ),
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          // Top Info Banner
                          AppGlassCard(
                            tone: AppGlassCardTone.accent,
                            padding: const EdgeInsets.symmetric(
                              horizontal: 14,
                              vertical: 10,
                            ),
                            margin: const EdgeInsets.only(bottom: 16),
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
                                    'Comparing ${pgs.length} shortlisted accommodations in Ahmedabad.',
                                    style: AppTypography.bodySmall(
                                      color: t.palette.text,
                                    ).copyWith(fontWeight: FontWeight.w600),
                                  ),
                                ),
                              ],
                            ),
                          ),

                          // Side-by-side Table Matrix
                          AppGlassCard(
                            padding: EdgeInsets.zero,
                            child: SingleChildScrollView(
                              scrollDirection: Axis.horizontal,
                              child: Table(
                                defaultColumnWidth: FixedColumnWidth(
                                  pgs.length == 1
                                      ? (MediaQuery.of(context).size.width - 34)
                                      : (pgs.length == 2
                                            ? (MediaQuery.of(
                                                        context,
                                                      ).size.width -
                                                      34) /
                                                  2
                                            : 164.0),
                                ),
                                border: TableBorder.symmetric(
                                  inside: BorderSide(
                                    color: t.hairline,
                                    width: 1,
                                  ),
                                ),
                                children: [
                                  // 1. Header Card Row (Image, Name, Delete)
                                  TableRow(
                                    children: pgs
                                        .map(
                                          (pg) =>
                                              _buildHeaderCell(context, pg, t),
                                        )
                                        .toList(),
                                  ),

                                  // 2. Monthly Rent Row
                                  _buildSectionHeaderRow(
                                    'PRICING & DEPOSIT',
                                    pgs.length,
                                    t,
                                  ),
                                  TableRow(
                                    children: pgs
                                        .map(
                                          (pg) => _buildDataCell(
                                            label: 'Monthly Rent',
                                            value: CurrencyFormatter.format(
                                              pg.monthlyRent,
                                            ),
                                            isHighlighted: true,
                                            t: t,
                                          ),
                                        )
                                        .toList(),
                                  ),
                                  TableRow(
                                    children: pgs
                                        .map(
                                          (pg) => _buildDataCell(
                                            label: 'Security Deposit',
                                            value: CurrencyFormatter.format(
                                              pg.securityDeposit,
                                            ),
                                            t: t,
                                          ),
                                        )
                                        .toList(),
                                  ),

                                  // 3. Accommodation Specs
                                  _buildSectionHeaderRow(
                                    'ROOM & AMENITIES',
                                    pgs.length,
                                    t,
                                  ),
                                  TableRow(
                                    children: pgs
                                        .map(
                                          (pg) => _buildDataCell(
                                            label: 'Sharing Types',
                                            value: pg.sharingType,
                                            t: t,
                                          ),
                                        )
                                        .toList(),
                                  ),
                                  TableRow(
                                    children: pgs
                                        .map(
                                          (pg) => _buildDataCell(
                                            label: 'Food Plan',
                                            value: pg.foodOption,
                                            t: t,
                                          ),
                                        )
                                        .toList(),
                                  ),
                                  TableRow(
                                    children: pgs
                                        .map(
                                          (pg) => _buildDataCell(
                                            label: 'Electricity',
                                            value: pg.electricityOption,
                                            t: t,
                                          ),
                                        )
                                        .toList(),
                                  ),
                                  TableRow(
                                    children: pgs
                                        .map(
                                          (pg) => _buildDataCell(
                                            label: 'Minimum Stay',
                                            value: pg.minimumStay,
                                            t: t,
                                          ),
                                        )
                                        .toList(),
                                  ),

                                  // 4. Amenities Checklist
                                  _buildSectionHeaderRow(
                                    'ESSENTIALS CHECKLIST',
                                    pgs.length,
                                    t,
                                  ),
                                  TableRow(
                                    children: pgs
                                        .map(
                                          (pg) => _buildChecklistCell(
                                            'Wi-Fi',
                                            pg.amenities.contains('Wi-Fi'),
                                            t,
                                          ),
                                        )
                                        .toList(),
                                  ),
                                  TableRow(
                                    children: pgs
                                        .map(
                                          (pg) => _buildChecklistCell(
                                            'Air Conditioning',
                                            pg.amenities.contains('AC'),
                                            t,
                                          ),
                                        )
                                        .toList(),
                                  ),
                                  TableRow(
                                    children: pgs
                                        .map(
                                          (pg) => _buildChecklistCell(
                                            '24/7 Security & CCTV',
                                            pg.amenities.contains(
                                                  '24/7 security',
                                                ) ||
                                                pg.amenities.contains('CCTV'),
                                            t,
                                          ),
                                        )
                                        .toList(),
                                  ),
                                  TableRow(
                                    children: pgs
                                        .map(
                                          (pg) => _buildChecklistCell(
                                            'Washing Machine',
                                            pg.amenities.contains(
                                              'Washing machine',
                                            ),
                                            t,
                                          ),
                                        )
                                        .toList(),
                                  ),

                                  // 5. Direct View Action
                                  TableRow(
                                    children: pgs
                                        .map(
                                          (pg) => _buildActionCell(context, pg),
                                        )
                                        .toList(),
                                  ),
                                ],
                              ),
                            ),
                          ),
                        ],
                      ),
                    ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildEmptyState(BuildContext context, AppAppearanceTokens t) {
    return Center(
      child: Padding(
        padding: const EdgeInsets.all(28),
        child: AppGlassCard(
          tone: AppGlassCardTone.elevated,
          padding: const EdgeInsets.all(24),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              Container(
                padding: const EdgeInsets.all(20),
                decoration: BoxDecoration(
                  color: t.palette.softBg,
                  border: Border.all(color: t.palette.softBorder),
                  shape: BoxShape.circle,
                ),
                child: Icon(
                  Icons.compare_arrows_rounded,
                  size: 46,
                  color: t.palette.text,
                ),
              ),
              const SizedBox(height: 16),
              Text(
                'No PGs Added to Compare',
                style: AppTypography.titleMedium(color: t.foreground),
              ),
              const SizedBox(height: 8),
              Text(
                'Tap the "Compare" icon on any PG card or details screen to compare up to 3 properties side-by-side.',
                textAlign: TextAlign.center,
                style: AppTypography.bodySmall(color: t.fgMuted),
              ),
              const SizedBox(height: 20),
              AppGlassButton(
                label: 'Explore PGs',
                isPill: true,
                onPressed: () => Navigator.pop(context),
              ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildHeaderCell(
    BuildContext context,
    PGModel pg,
    AppAppearanceTokens t,
  ) {
    return Container(
      padding: const EdgeInsets.all(12),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              AppStatusChip(
                label: pg.type.label.toUpperCase(),
                tone: AppStatusTone.primary,
              ),
              GestureDetector(
                onTap: () => appState.toggleCompare(pg.id),
                child: Icon(Icons.close_rounded, size: 18, color: t.danger.fg),
              ),
            ],
          ),
          const SizedBox(height: 8),
          ClipRRect(
            borderRadius: BorderRadius.circular(8),
            child: Image.network(
              pg.photos.isNotEmpty ? pg.photos.first : '',
              height: 75,
              width: double.infinity,
              fit: BoxFit.cover,
              errorBuilder: (_, _, _) => Container(
                height: 75,
                color: t.surfaceSubtle,
                child: Icon(Icons.apartment_rounded, color: t.fgMuted),
              ),
            ),
          ),
          const SizedBox(height: 8),
          Text(
            pg.name,
            style: AppTypography.titleSmall(
              color: t.foreground,
            ).copyWith(fontSize: 12),
            maxLines: 2,
            overflow: TextOverflow.ellipsis,
          ),
          Text(
            pg.locality,
            style: AppTypography.bodySmall(
              color: t.fgMuted,
            ).copyWith(fontSize: 10),
            maxLines: 1,
            overflow: TextOverflow.ellipsis,
          ),
        ],
      ),
    );
  }

  TableRow _buildSectionHeaderRow(
    String title,
    int colCount,
    AppAppearanceTokens t,
  ) {
    return TableRow(
      decoration: BoxDecoration(color: t.surfaceSubtle),
      children: List.generate(
        colCount,
        (i) => Padding(
          padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
          child: Text(
            i == 0 ? title : '',
            style: AppTypography.monoBadge(
              color: t.palette.text,
            ).copyWith(fontSize: 9),
          ),
        ),
      ),
    );
  }

  Widget _buildDataCell({
    required String label,
    required String value,
    bool isHighlighted = false,
    required AppAppearanceTokens t,
  }) {
    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 8),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            label,
            style: AppTypography.monoLabel(
              color: t.fgSubtle,
            ).copyWith(fontSize: 8),
          ),
          const SizedBox(height: 2),
          Text(
            value,
            style: isHighlighted
                ? AppTypography.monoPrice(
                    color: t.palette.text,
                  ).copyWith(fontSize: 13)
                : AppTypography.titleSmall(
                    color: t.foreground,
                  ).copyWith(fontSize: 11),
            maxLines: 2,
            overflow: TextOverflow.ellipsis,
          ),
        ],
      ),
    );
  }

  Widget _buildChecklistCell(
    String feature,
    bool hasFeature,
    AppAppearanceTokens t,
  ) {
    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 8),
      child: Row(
        children: [
          Icon(
            hasFeature ? Icons.check_circle_rounded : Icons.cancel_rounded,
            size: 16,
            color: hasFeature ? t.success.fg : t.fgSubtle,
          ),
          const SizedBox(width: 6),
          Expanded(
            child: Text(
              feature,
              style: TextStyle(
                fontSize: 10,
                fontWeight: hasFeature ? FontWeight.w600 : FontWeight.normal,
                color: hasFeature ? t.foreground : t.fgSubtle,
              ),
              overflow: TextOverflow.ellipsis,
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildActionCell(BuildContext context, PGModel pg) {
    return Padding(
      padding: const EdgeInsets.all(8),
      child: AppGlassButton(
        label: 'View Details',
        isCompact: true,
        expand: true,
        onPressed: () {
          Navigator.push(
            context,
            MaterialPageRoute(
              builder: (_) => PGWebScreen(pg: pg, appState: appState),
            ),
          );
        },
      ),
    );
  }
}
