import 'package:flutter/material.dart';
import 'package:pgcity/core/constants/app_colors.dart';
import 'package:pgcity/core/constants/app_typography.dart';
import 'package:pgcity/presentation/widgets/glass_ui.dart';

class PrivacyPolicyModal extends StatelessWidget {
  const PrivacyPolicyModal({super.key});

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
                      'Privacy & DPDP Compliance',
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
                    tone: AppGlassCardTone.accent,
                    borderColor: t.success.border,
                    child: Row(
                      children: [
                        Icon(
                          Icons.security_rounded,
                          color: t.success.fg,
                          size: 24,
                        ),
                        const SizedBox(width: 10),
                        Expanded(
                          child: Text(
                            'PGCity complies with the Digital Personal Data Protection Act, 2023 (DPDP Act).',
                            style: AppTypography.bodySmall(
                              color: t.foreground,
                            ).copyWith(fontWeight: FontWeight.w600),
                          ),
                        ),
                      ],
                    ),
                  ),
                  SizedBox(height: t.pageGap),
                  _policyCard(
                    t,
                    '1. Notice & Data We Collect',
                    'We only collect personal information necessary to facilitate accommodation discovery and verified enrollment: Full Name, Verified Mobile Number, Email Address, Age, Gender, and Preferred Move-in Date.',
                  ),
                  _policyCard(
                    t,
                    '2. Why We Collect Your Data',
                    'Your data is utilized exclusively for:\n• Displaying personalized PG accommodation options.\n• Transmitting verified enrollment leads to property managers.\n• Authenticating your identity via secure 6-digit OTP.\n• Sending real-time notifications regarding application acceptance or rejection.',
                  ),
                  _policyCard(
                    t,
                    '3. Protection of Contact Numbers',
                    'Property owner contact numbers and applicant personal details are never exposed in public unauthenticated APIs. Contact numbers are revealed solely through authenticated rewarded ad completion or formal enrollment submission.',
                  ),
                  _policyCard(
                    t,
                    '4. Consent Withdrawal & Right to Erasure',
                    'In accordance with the DPDP Act 2023, you have full control over your personal data. You may withdraw consent or permanently erase your account and enrollment history at any time using the "Delete Account" option in your Profile settings.',
                  ),
                  const SizedBox(height: 16),
                  AppGlassButton(
                    label: 'I Understand',
                    expand: true,
                    onPressed: () => Navigator.pop(context),
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _policyCard(dynamic t, String title, String body) {
    return AppGlassCard(
      margin: EdgeInsets.only(bottom: t.gridGap),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(title, style: AppTypography.titleMedium(color: t.foreground)),
          const SizedBox(height: 6),
          Text(body, style: AppTypography.bodyMedium(color: t.fgMuted)),
        ],
      ),
    );
  }
}
