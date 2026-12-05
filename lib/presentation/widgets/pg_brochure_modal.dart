import 'package:flutter/material.dart';
import 'package:pgcity/core/constants/app_typography.dart';
import 'package:pgcity/core/services/pg_share_service.dart';
import 'package:pgcity/core/theme/appearance_tokens.dart';
import 'package:pgcity/core/utils/currency_formatter.dart';
import 'package:pgcity/data/models/pg_model.dart';
import 'package:pgcity/presentation/widgets/glass_ui.dart';

class PGBrochureModal extends StatelessWidget {
  final PGModel pg;

  const PGBrochureModal({super.key, required this.pg});

  @override
  Widget build(BuildContext context) {
    final t = context.tokens;

    return AppGlassModalSheet(
      maxHeightFraction: 0.88,
      padding: EdgeInsets.fromLTRB(
        20,
        4,
        20,
        24 + MediaQuery.paddingOf(context).bottom,
      ),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          const AppSheetDragHandle(),
          const SizedBox(height: 8),

          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      'Parent Share & Brochure',
                      style: AppTypography.titleMedium(color: t.foreground),
                    ),
                    Text(
                      'Formatted property card with verified specs',
                      style: AppTypography.bodySmall(color: t.fgMuted),
                    ),
                  ],
                ),
              ),
              IconButton(
                icon: Icon(Icons.close_rounded, color: t.fgMuted),
                onPressed: () => Navigator.pop(context),
              ),
            ],
          ),
          const SizedBox(height: 14),

          // Visual Brochure Card
          Expanded(
            child: SingleChildScrollView(
              child: AppGlassCard(
                tone: AppGlassCardTone.subtle,
                padding: const EdgeInsets.all(16),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    // Brand Header on Brochure
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        Row(
                          children: [
                            Transform.rotate(
                              angle: -0.785398,
                              child: Container(
                                width: 14,
                                height: 14,
                                decoration: BoxDecoration(
                                  color: t.palette.solidBg,
                                  borderRadius: const BorderRadius.only(
                                    topLeft: Radius.circular(6),
                                    topRight: Radius.circular(6),
                                    bottomRight: Radius.circular(6),
                                  ),
                                ),
                              ),
                            ),
                            const SizedBox(width: 6),
                            Text(
                              'PGCity Verified Listing',
                              style: AppTypography.monoBadge(
                                color: t.palette.text,
                              ).copyWith(fontSize: 10),
                            ),
                          ],
                        ),
                        if (pg.isVerified)
                          const AppStatusChip(
                            label: '100% INSPECTED',
                            tone: AppStatusTone.success,
                          ),
                      ],
                    ),
                    const SizedBox(height: 12),

                    // Property Photo & Title
                    ClipRRect(
                      borderRadius: BorderRadius.circular(10),
                      child: Image.network(
                        pg.photos.isNotEmpty ? pg.photos.first : '',
                        height: 140,
                        width: double.infinity,
                        fit: BoxFit.cover,
                        errorBuilder: (_, _, _) => Container(
                          height: 140,
                          color: t.palette.softBg,
                          child: Icon(
                            Icons.apartment_rounded,
                            size: 36,
                            color: t.palette.text,
                          ),
                        ),
                      ),
                    ),
                    const SizedBox(height: 12),

                    Text(
                      pg.name,
                      style: AppTypography.displaySmall(
                        color: t.foreground,
                      ).copyWith(fontSize: 18),
                    ),
                    Text(
                      '${pg.address}, ${pg.locality}, Ahmedabad',
                      style: AppTypography.bodySmall(color: t.fgMuted),
                    ),
                    const SizedBox(height: 12),

                    // Pricing Grid
                    Row(
                      children: [
                        Expanded(
                          child: AppGlassCard(
                            borderRadius: t.controlRadius,
                            padding: const EdgeInsets.all(10),
                            child: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                Text(
                                  'Monthly Rent',
                                  style: AppTypography.monoLabel(
                                    color: t.fgSubtle,
                                  ).copyWith(fontSize: 9),
                                ),
                                Text(
                                  '${CurrencyFormatter.format(pg.monthlyRent)}/mo',
                                  style: AppTypography.monoPrice(
                                    color: t.palette.text,
                                  ).copyWith(fontSize: 13),
                                ),
                              ],
                            ),
                          ),
                        ),
                        const SizedBox(width: 8),
                        Expanded(
                          child: AppGlassCard(
                            borderRadius: t.controlRadius,
                            padding: const EdgeInsets.all(10),
                            child: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                Text(
                                  'Security Deposit',
                                  style: AppTypography.monoLabel(
                                    color: t.fgSubtle,
                                  ).copyWith(fontSize: 9),
                                ),
                                Text(
                                  CurrencyFormatter.format(pg.securityDeposit),
                                  style: AppTypography.titleSmall(
                                    color: t.foreground,
                                  ).copyWith(fontSize: 13),
                                ),
                              ],
                            ),
                          ),
                        ),
                      ],
                    ),
                    const SizedBox(height: 12),

                    // Specs List
                    _buildSpecRow('Room Sharing', pg.sharingType, t),
                    _buildSpecRow('Food Included', pg.foodOption, t),
                    _buildSpecRow('Electricity', pg.electricityOption, t),
                    _buildSpecRow('Lock-in / Minimum Stay', pg.minimumStay, t),
                    _buildSpecRow('Verified Contact', pg.contactNumber, t),
                    const SizedBox(height: 14),

                    // QR Code Simulation for 360 Tour
                    AppGlassCard(
                      tone: AppGlassCardTone.elevated,
                      borderRadius: t.controlRadius,
                      padding: const EdgeInsets.all(10),
                      child: Row(
                        children: [
                          Container(
                            padding: const EdgeInsets.all(8),
                            decoration: BoxDecoration(
                              color: t.surfaceSubtle,
                              borderRadius: BorderRadius.circular(8),
                            ),
                            child: Icon(
                              Icons.qr_code_2_rounded,
                              size: 36,
                              color: t.palette.text,
                            ),
                          ),
                          const SizedBox(width: 12),
                          Expanded(
                            child: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                Text(
                                  '360° Virtual Tour & Location',
                                  style: AppTypography.titleSmall(
                                    color: t.foreground,
                                  ).copyWith(fontSize: 12),
                                ),
                                Text(
                                  'Scan QR or click link in WhatsApp message to inspect rooms virtually.',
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
                  ],
                ),
              ),
            ),
          ),
          const SizedBox(height: 16),

          // Share Actions
          Row(
            children: [
              Expanded(
                child: ElevatedButton.icon(
                  onPressed: () async {
                    final shareText = PGShareService.generateParentShareText(
                      pg,
                    );
                    await PGShareService.copyToClipboard(shareText);
                    if (context.mounted) {
                      Navigator.pop(context);
                      ScaffoldMessenger.of(context).showSnackBar(
                        const SnackBar(
                          content: Text(
                            'WhatsApp message copied to clipboard! Ready to paste & send.',
                          ),
                          backgroundColor: Color(0xFF25D366),
                        ),
                      );
                    }
                  },
                  icon: const Icon(Icons.share_rounded, size: 16),
                  label: const FittedBox(child: Text('Share on WhatsApp')),
                  style: ElevatedButton.styleFrom(
                    backgroundColor: const Color(0xFF25D366),
                    foregroundColor: Colors.white,
                    padding: const EdgeInsets.symmetric(vertical: 14),
                  ),
                ),
              ),
            ],
          ),
        ],
      ),
    );
  }

  Widget _buildSpecRow(String label, String value, AppAppearanceTokens t) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 3),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          Text(label, style: AppTypography.bodySmall(color: t.fgMuted)),
          Flexible(
            child: Text(
              value,
              textAlign: TextAlign.end,
              style: AppTypography.titleSmall(color: t.foreground),
            ),
          ),
        ],
      ),
    );
  }
}
