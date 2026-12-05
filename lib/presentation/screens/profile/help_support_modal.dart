import 'package:flutter/material.dart';
import 'package:url_launcher/url_launcher.dart';
import 'package:pgcity/core/constants/app_typography.dart';
import 'package:pgcity/core/theme/appearance_tokens.dart';
import 'package:pgcity/presentation/widgets/glass_ui.dart';

class HelpSupportModal extends StatelessWidget {
  const HelpSupportModal({super.key});

  Future<void> _openSupportWhatsApp() async {
    final uri = Uri.parse(
      'https://wa.me/919876543210?text=Hello%20PGCity%20Support%2C%20I%20need%20help%20with%20an%20accommodation%20inquiry.',
    );
    if (await canLaunchUrl(uri)) {
      await launchUrl(uri, mode: LaunchMode.externalApplication);
    }
  }

  @override
  Widget build(BuildContext context) {
    final t = context.tokens;

    return Scaffold(
      backgroundColor: t.canvasBg,
      body: AppShellCanvas(
        child: Column(
          children: [
            AppGlassChromeBar(
              padding: EdgeInsets.fromLTRB(
                8,
                MediaQuery.of(context).padding.top + 8,
                16,
                10,
              ),
              child: Row(
                children: [
                  IconButton(
                    icon: Icon(
                      Icons.close_rounded,
                      size: 20,
                      color: t.foreground,
                    ),
                    onPressed: () => Navigator.pop(context),
                  ),
                  Expanded(
                    child: Text(
                      'Help & Support',
                      style: AppTypography.titleMedium(color: t.foreground),
                    ),
                  ),
                ],
              ),
            ),
            Expanded(
              child: ListView(
                padding: EdgeInsets.fromLTRB(16, 14, 16, 30 + t.pageGap),
                children: [
                  AppGlassCard(
                    tone: AppGlassCardTone.elevated,
                    child: Row(
                      children: [
                        Container(
                          width: 44,
                          height: 44,
                          decoration: BoxDecoration(
                            color: t.palette.softBg,
                            shape: BoxShape.circle,
                            border: Border.all(color: t.palette.softBorder),
                          ),
                          child: Icon(
                            Icons.headset_mic_rounded,
                            color: t.palette.text,
                            size: 22,
                          ),
                        ),
                        const SizedBox(width: 14),
                        Expanded(
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text(
                                'Direct Support Team',
                                style: AppTypography.titleSmall(
                                  color: t.foreground,
                                ),
                              ),
                              const SizedBox(height: 2),
                              Text(
                                'Available Mon-Sat 9AM-8PM',
                                style: AppTypography.bodySmall(
                                  color: t.fgMuted,
                                ),
                              ),
                            ],
                          ),
                        ),
                        AppGlassButton(
                          label: 'Chat',
                          icon: Icons.chat_bubble_outline_rounded,
                          isCompact: true,
                          onPressed: _openSupportWhatsApp,
                        ),
                      ],
                    ),
                  ),
                  SizedBox(height: t.pageGap),
                  Text(
                    'Frequently Asked Questions',
                    style: AppTypography.titleMedium(color: t.foreground),
                  ),
                  const SizedBox(height: 12),
                  _buildFAQItem(
                    'Why is contact unlocking gated by a short ad?',
                    'PGCity provides 100% free PG discovery, virtual tours, and verified pricing to students without any subscription fees. Rewarded partner ads keep the platform free while preventing automated web scrapers and telemarketers from spamming property owners.',
                    t,
                  ),
                  _buildFAQItem(
                    'What does "Under Review" status mean for my enrollment?',
                    'When you submit an enrollment request, the PGCity Operations team reviews your preferred move-in date and room sharing availability with the property manager. You will receive an instant notification when your application is accepted.',
                    t,
                  ),
                  _buildFAQItem(
                    'How are PGs verified by PGCity?',
                    'Every listing published on PGCity is physically inspected by our ground ops team to verify cleanliness, food hygiene, safety measures, Wi-Fi speed, and accurate photographs.',
                    t,
                  ),
                  _buildFAQItem(
                    'Is my personal data safe?',
                    'Yes. PGCity adheres strictly to the Digital Personal Data Protection Act 2023. We never sell your personal information or spam your contact number.',
                    t,
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildFAQItem(String question, String answer, AppAppearanceTokens t) {
    return AppGlassCard(
      padding: EdgeInsets.zero,
      margin: EdgeInsets.only(bottom: t.gridGap),
      child: ExpansionTile(
        tilePadding: const EdgeInsets.symmetric(horizontal: 14, vertical: 2),
        iconColor: t.palette.text,
        collapsedIconColor: t.fgMuted,
        shape: const Border(),
        collapsedShape: const Border(),
        title: Text(
          question,
          style: AppTypography.titleSmall(
            color: t.foreground,
          ).copyWith(fontSize: 13),
        ),
        childrenPadding: const EdgeInsets.fromLTRB(14, 0, 14, 14),
        children: [
          Text(answer, style: AppTypography.bodySmall(color: t.fgMuted)),
        ],
      ),
    );
  }
}
