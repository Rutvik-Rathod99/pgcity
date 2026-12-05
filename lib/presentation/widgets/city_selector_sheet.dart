import 'package:flutter/material.dart';
import 'package:pgcity/core/constants/app_typography.dart';
import 'package:pgcity/core/theme/appearance_tokens.dart';
import 'package:pgcity/presentation/widgets/glass_ui.dart';

class CitySelectorSheet extends StatelessWidget {
  final String currentCity;
  final ValueChanged<String> onSelectCity;

  const CitySelectorSheet({
    super.key,
    required this.currentCity,
    required this.onSelectCity,
  });

  static const List<Map<String, dynamic>> cities = [
    {
      'name': 'Ahmedabad, Gujarat',
      'localityCount': '150+ Verified PGs',
      'isAvailable': true,
    },
    {
      'name': 'Gandhinagar, Gujarat',
      'localityCount': 'Coming Soon (Phase 2)',
      'isAvailable': false,
    },
    {
      'name': 'Vadodara, Gujarat',
      'localityCount': 'Coming Soon (Phase 2)',
      'isAvailable': false,
    },
    {
      'name': 'Surat, Gujarat',
      'localityCount': 'Coming Soon (Phase 2)',
      'isAvailable': false,
    },
    {
      'name': 'Pune, Maharashtra',
      'localityCount': 'Coming Soon (Phase 3)',
      'isAvailable': false,
    },
    {
      'name': 'Bengaluru, Karnataka',
      'localityCount': 'Coming Soon (Phase 3)',
      'isAvailable': false,
    },
  ];

  @override
  Widget build(BuildContext context) {
    final t = context.tokens;

    return AppGlassModalSheet(
      padding: EdgeInsets.fromLTRB(
        20,
        4,
        20,
        28 + MediaQuery.paddingOf(context).bottom,
      ),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const AppSheetDragHandle(),
          const SizedBox(height: 10),

          Text(
            'Select Discovery City',
            style: AppTypography.displaySmall(color: t.foreground),
          ),
          const SizedBox(height: 4),
          Text(
            'PGCity is currently live across major student & corporate hubs in Ahmedabad.',
            style: AppTypography.bodyMedium(color: t.fgMuted),
          ),
          const SizedBox(height: 18),

          for (final c in cities) ...[
            Builder(
              builder: (context) {
                final isSelected = currentCity == c['name'];
                final isAvailable = c['isAvailable'] as bool;
                return Padding(
                  padding: const EdgeInsets.only(bottom: 8),
                  child: AppGlassCard(
                    tone: isSelected
                        ? AppGlassCardTone.accent
                        : AppGlassCardTone.standard,
                    borderColor: isSelected ? t.palette.solidBg : t.border,
                    borderWidth: isSelected ? 1.5 : 1,
                    borderRadius: t.controlRadius + 2,
                    padding: const EdgeInsets.symmetric(
                      horizontal: 14,
                      vertical: 12,
                    ),
                    onTap: isAvailable
                        ? () {
                            onSelectCity(c['name'] as String);
                            Navigator.pop(context);
                          }
                        : null,
                    child: Row(
                      children: [
                        Icon(
                          Icons.location_city_rounded,
                          size: 20,
                          color: isSelected ? t.palette.text : t.fgMuted,
                        ),
                        const SizedBox(width: 12),
                        Expanded(
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text(
                                c['name'] as String,
                                style: AppTypography.titleSmall(
                                  color: isSelected
                                      ? t.palette.text
                                      : (isAvailable
                                            ? t.foreground
                                            : t.fgSubtle),
                                ),
                              ),
                              Text(
                                c['localityCount'] as String,
                                style: AppTypography.bodySmall(
                                  color: isSelected
                                      ? t.palette.text
                                      : t.fgMuted,
                                ),
                              ),
                            ],
                          ),
                        ),
                        if (isSelected)
                          Icon(
                            Icons.check_circle_rounded,
                            color: t.palette.text,
                            size: 20,
                          )
                        else if (!isAvailable)
                          const AppStatusChip(
                            label: 'EXPANDING',
                            tone: AppStatusTone.neutral,
                          ),
                      ],
                    ),
                  ),
                );
              },
            ),
          ],
        ],
      ),
    );
  }
}
