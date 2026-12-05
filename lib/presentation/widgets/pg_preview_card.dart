import 'package:flutter/material.dart';
import 'package:pgcity/core/constants/app_colors.dart';
import 'package:pgcity/core/constants/app_typography.dart';
import 'package:pgcity/core/utils/currency_formatter.dart';
import 'package:pgcity/data/models/pg_model.dart';
import 'package:pgcity/presentation/widgets/glass_ui.dart';

class PGPreviewCard extends StatelessWidget {
  final PGModel pg;
  final bool isLiked;
  final VoidCallback onToggleLike;
  final bool isCompared;
  final VoidCallback? onToggleCompare;
  final VoidCallback onTap;

  const PGPreviewCard({
    super.key,
    required this.pg,
    required this.isLiked,
    required this.onToggleLike,
    this.isCompared = false,
    this.onToggleCompare,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    final t = context.tokens;

    return AppGlassCard(
      onTap: onTap,
      padding: EdgeInsets.all((t.cardPad - 2).clamp(10, 18)),
      borderColor: isCompared ? t.palette.solidBg : null,
      borderWidth: isCompared ? 1.5 : 1,
      child: Row(
        children: [
          // Thumbnail Image with Verified Badge overlay
          Stack(
            children: [
              ClipRRect(
                borderRadius: BorderRadius.circular(t.controlRadius),
                child: Image.network(
                  pg.photos.isNotEmpty
                      ? pg.photos.first
                      : 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=400&q=80',
                  width: 78,
                  height: 78,
                  fit: BoxFit.cover,
                  errorBuilder: (_, _, _) => Container(
                    width: 78,
                    height: 78,
                    decoration: BoxDecoration(
                      color: t.palette.softBg,
                      borderRadius: BorderRadius.circular(t.controlRadius),
                    ),
                    child: Icon(Icons.apartment_rounded, color: t.palette.text),
                  ),
                ),
              ),
              if (pg.isVerified)
                Positioned(
                  top: 5,
                  left: 5,
                  child: Container(
                    padding: const EdgeInsets.symmetric(
                      horizontal: 5,
                      vertical: 2,
                    ),
                    decoration: BoxDecoration(
                      color: t.isDark
                          ? const Color(0xFF065F46)
                          : const Color(0xFF047857),
                      borderRadius: BorderRadius.circular(999),
                    ),
                    child: const Row(
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        Icon(
                          Icons.check_circle_rounded,
                          size: 8,
                          color: Colors.white,
                        ),
                        SizedBox(width: 2),
                        Text(
                          'VERIFIED',
                          style: TextStyle(
                            fontSize: 7,
                            fontWeight: FontWeight.w700,
                            color: Colors.white,
                            letterSpacing: 0.4,
                          ),
                        ),
                      ],
                    ),
                  ),
                ),
            ],
          ),
          const SizedBox(width: 12),

          // Content details
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              mainAxisSize: MainAxisSize.min,
              children: [
                // Title, Compare & Like Actions
                Row(
                  children: [
                    Expanded(
                      child: Text(
                        pg.name,
                        style: AppTypography.titleMedium(
                          color: t.foreground,
                        ).copyWith(fontWeight: FontWeight.w700),
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                      ),
                    ),
                    if (onToggleCompare != null)
                      GestureDetector(
                        onTap: onToggleCompare,
                        behavior: HitTestBehavior.opaque,
                        child: Padding(
                          padding: const EdgeInsets.symmetric(horizontal: 5),
                          child: Icon(
                            isCompared
                                ? Icons.compare_arrows_rounded
                                : Icons.compare_arrows_outlined,
                            size: 20,
                            color: isCompared ? t.palette.text : t.fgSubtle,
                          ),
                        ),
                      ),
                    GestureDetector(
                      onTap: onToggleLike,
                      behavior: HitTestBehavior.opaque,
                      child: Padding(
                        padding: const EdgeInsets.only(left: 4),
                        child: Icon(
                          isLiked
                              ? Icons.favorite_rounded
                              : Icons.favorite_border_rounded,
                          size: 20,
                          color: isLiked ? AppColors.likedRed : t.fgSubtle,
                        ),
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 3),

                // PG Type & Distance
                Text(
                  '${pg.type.label} · ${pg.distanceKm} km away · ${pg.locality}',
                  style: AppTypography.bodySmall(color: t.fgMuted),
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                ),
                const SizedBox(height: 8),

                // Price and View PG Pill Button
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    RichText(
                      text: TextSpan(
                        children: [
                          TextSpan(
                            text: CurrencyFormatter.format(pg.monthlyRent),
                            style: AppTypography.monoPrice(
                              color: t.palette.text,
                            ).copyWith(fontSize: 14),
                          ),
                          TextSpan(
                            text: '/mo',
                            style: AppTypography.bodySmall(color: t.fgMuted),
                          ),
                        ],
                      ),
                    ),
                    Container(
                      padding: const EdgeInsets.symmetric(
                        horizontal: 10,
                        vertical: 5,
                      ),
                      decoration: BoxDecoration(
                        color: t.palette.softBg,
                        borderRadius: BorderRadius.circular(999),
                        border: Border.all(color: t.palette.softBorder),
                      ),
                      child: Row(
                        mainAxisSize: MainAxisSize.min,
                        children: [
                          Text(
                            'View PG',
                            style: AppTypography.button(
                              color: t.palette.text,
                            ).copyWith(fontSize: 11),
                          ),
                          const SizedBox(width: 3),
                          Icon(
                            Icons.arrow_forward_ios_rounded,
                            size: 10,
                            color: t.palette.text,
                          ),
                        ],
                      ),
                    ),
                  ],
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}
