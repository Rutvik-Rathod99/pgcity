import 'package:flutter/material.dart';
import 'package:pgcity/core/constants/app_typography.dart';
import 'package:pgcity/core/theme/appearance_tokens.dart';
import 'package:pgcity/core/utils/currency_formatter.dart';
import 'package:pgcity/data/models/pg_model.dart';

class CustomPinMarker extends StatelessWidget {
  final PGModel pg;
  final bool isSelected;
  final VoidCallback onTap;

  const CustomPinMarker({
    super.key,
    required this.pg,
    required this.isSelected,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    final t = context.tokens;

    return GestureDetector(
      onTap: onTap,
      behavior: HitTestBehavior.opaque,
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          // Price & Name Tag on Selected / Hover
          AnimatedContainer(
            duration: const Duration(milliseconds: 200),
            padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
            margin: const EdgeInsets.only(bottom: 4),
            decoration: BoxDecoration(
              color: isSelected ? t.palette.solidBg : t.surfacePopover,
              borderRadius: BorderRadius.circular(8),
              border: Border.all(
                color: isSelected ? t.colorTheme.accent : t.borderStrong,
                width: isSelected ? 1.5 : 1,
              ),
              boxShadow: t.pillShadows,
            ),
            child: Row(
              mainAxisSize: MainAxisSize.min,
              children: [
                Text(
                  CurrencyFormatter.format(pg.monthlyRent),
                  style: AppTypography.monoPrice(
                    color: isSelected ? t.palette.solidText : t.palette.text,
                  ).copyWith(fontSize: 11),
                ),
                const SizedBox(width: 4),
                Text(
                  '· ${pg.name}',
                  style: AppTypography.monoBadge(
                    color: isSelected ? t.palette.solidText : t.foreground,
                  ).copyWith(fontSize: 10),
                ),
              ],
            ),
          ),
          // 45° Rotated Signature Pin Marker (matches PRD .brand .pin & UI Mockup)
          Stack(
            alignment: Alignment.center,
            children: [
              // Pulse ring if selected
              if (isSelected)
                Container(
                  width: 38,
                  height: 38,
                  decoration: BoxDecoration(
                    shape: BoxShape.circle,
                    color: t.colorTheme.primary.withValues(alpha: 0.25),
                  ),
                ),
              // Pin Shape (rotated -45 deg rounded rect)
              Transform.rotate(
                angle: -0.785398, // -45 deg in radians
                child: Container(
                  width: isSelected ? 24 : 18,
                  height: isSelected ? 24 : 18,
                  decoration: BoxDecoration(
                    color: isSelected ? t.palette.solidBg : t.colorTheme.accent,
                    borderRadius: const BorderRadius.only(
                      topLeft: Radius.circular(16),
                      topRight: Radius.circular(16),
                      bottomRight: Radius.circular(16),
                      bottomLeft: Radius.zero,
                    ),
                    border: Border.all(
                      color: isSelected ? t.colorTheme.accent : Colors.white,
                      width: isSelected ? 2.5 : 1.5,
                    ),
                    boxShadow: [
                      BoxShadow(
                        color: Colors.black.withValues(alpha: 0.22),
                        blurRadius: 10,
                        offset: const Offset(0, 4),
                      ),
                    ],
                  ),
                ),
              ),
              // Inner Dot
              Container(
                width: isSelected ? 6 : 4,
                height: isSelected ? 6 : 4,
                decoration: BoxDecoration(
                  shape: BoxShape.circle,
                  color: isSelected ? t.palette.solidText : t.foreground,
                ),
              ),
            ],
          ),
        ],
      ),
    );
  }
}
