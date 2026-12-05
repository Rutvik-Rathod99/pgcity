import 'package:flutter/material.dart';
import 'package:pgcity/core/constants/app_typography.dart';
import 'package:pgcity/core/theme/appearance_tokens.dart';
import 'package:pgcity/presentation/widgets/glass_ui.dart';

class TermsConditionsModal extends StatelessWidget {
  const TermsConditionsModal({super.key});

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
                    icon: Icon(Icons.arrow_back_rounded, color: t.foreground),
                    onPressed: () => Navigator.pop(context),
                  ),
                  Expanded(
                    child: Text(
                      'Terms and Conditions',
                      style: AppTypography.displaySmall(color: t.foreground),
                    ),
                  ),
                ],
              ),
            ),
            Expanded(
              child: ListView(
                padding: EdgeInsets.fromLTRB(16, 14, 16, 36 + t.pageGap),
                children: [
                  AppGlassCard(
                    tone: AppGlassCardTone.elevated,
                    child: Row(
                      children: [
                        Container(
                          width: 44,
                          height: 44,
                          decoration: BoxDecoration(
                            color: t.palette.solidBg,
                            borderRadius: BorderRadius.circular(
                              t.controlRadius,
                            ),
                          ),
                          child: Icon(
                            Icons.gavel_rounded,
                            color: t.palette.solidText,
                            size: 22,
                          ),
                        ),
                        const SizedBox(width: 14),
                        Expanded(
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text(
                                'PGCity Terms of Service',
                                style: AppTypography.titleMedium(
                                  color: t.foreground,
                                ),
                              ),
                              const SizedBox(height: 2),
                              Text(
                                'Effective: August 2026 · Ahmedabad, Gujarat',
                                style: AppTypography.monoLabel(
                                  color: t.fgMuted,
                                ).copyWith(fontSize: 10),
                              ),
                            ],
                          ),
                        ),
                      ],
                    ),
                  ),
                  SizedBox(height: t.pageGap),
                  _buildClauseSection(
                    t: t,
                    number: '1',
                    title: 'Nature of Discovery Platform',
                    content:
                        'PGCity operates as a curated digital discovery platform for students and working professionals seeking Paying Guest (PG) and co-living accommodations across Ahmedabad (including Navrangpura, Satellite, Vastrapur, Bodakdev, SG Highway, Gandhinagar, and university hubs). PGCity does not own, manage, or operate individual PG properties.',
                  ),
                  _buildClauseSection(
                    t: t,
                    number: '2',
                    title: '100% Physical Verification Disclaimer',
                    content:
                        'While PGCity field executives conduct rigorous on-ground physical inspections to verify photos, room sharing types, security measures, and listed amenities (Wi-Fi, AC, RO Water, CCTV), real-time availability and meal quality are subject to direct confirmation with the property owner.',
                  ),
                  _buildClauseSection(
                    t: t,
                    number: '3',
                    title: 'Zero Brokerage & Contact Unlocking',
                    content:
                        'PGCity provides 100% zero-brokerage contact unlocking for genuine applicants. Users may directly connect with verified landlords via Phone and WhatsApp. PGCity does not charge brokerage commissions on finalized tenancies.',
                  ),
                  _buildClauseSection(
                    t: t,
                    number: '4',
                    title: 'Security Deposits & Rental Agreements',
                    content:
                        'All security deposit terms, refund guidelines, notice periods (standard 30 days in Ahmedabad), and monthly rent payment schedules must be formalized directly between the tenant and property owner through a standard PG agreement.',
                  ),
                  _buildClauseSection(
                    t: t,
                    number: '5',
                    title: 'House Rules & Code of Conduct',
                    content:
                        'Tenants agree to strictly abide by individual PG guidelines including curfew timings (where applicable), visitor policies, non-smoking rules, and noise regulations in residential housing societies across Ahmedabad.',
                  ),
                  _buildClauseSection(
                    t: t,
                    number: '6',
                    title: 'Data Privacy & Right to Erasure (DPDP Act 2023)',
                    content:
                        'PGCity complies with the Digital Personal Data Protection Act 2023 and Apple App Store Review Guideline 5.1.1(v). You have the right to request immediate and permanent erasure of your personal data, saved enrollments, and unlocked contact history through the "Delete Account" option in your Profile at any time.',
                  ),
                  _buildClauseSection(
                    t: t,
                    number: '7',
                    title: 'Governing Law & Jurisdiction',
                    content:
                        'These terms and conditions are governed by the laws of India. Any disputes arising in connection with the platform shall be subject to the exclusive jurisdiction of the competent courts in Ahmedabad, Gujarat.',
                  ),
                  const SizedBox(height: 16),
                  Center(
                    child: Text(
                      'PGCity Ahmedabad · Application Version 1.0.0 (Build 100)',
                      style: AppTypography.monoLabel(
                        color: t.fgSubtle,
                      ).copyWith(fontSize: 10),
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

  Widget _buildClauseSection({
    required AppAppearanceTokens t,
    required String number,
    required String title,
    required String content,
  }) {
    return AppGlassCard(
      margin: EdgeInsets.only(bottom: t.gridGap),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Container(
                width: 24,
                height: 24,
                decoration: BoxDecoration(
                  color: t.palette.solidBg,
                  borderRadius: BorderRadius.circular(6),
                ),
                child: Center(
                  child: Text(
                    number,
                    style: AppTypography.monoBadge(
                      color: t.palette.solidText,
                    ).copyWith(fontSize: 11),
                  ),
                ),
              ),
              const SizedBox(width: 10),
              Expanded(
                child: Text(
                  title,
                  style: AppTypography.titleMedium(color: t.foreground),
                ),
              ),
            ],
          ),
          const SizedBox(height: 8),
          Text(content, style: AppTypography.bodyMedium(color: t.fgMuted)),
        ],
      ),
    );
  }
}
