import 'package:flutter/material.dart';
import 'package:intl/intl.dart';
import 'package:pgcity/core/constants/app_typography.dart';
import 'package:pgcity/core/theme/appearance_tokens.dart';
import 'package:pgcity/data/models/pg_model.dart';
import 'package:pgcity/presentation/widgets/glass_ui.dart';

class EnrollmentSuccessDialog extends StatelessWidget {
  final PGModel pg;
  final String applicantName;
  final DateTime moveInDate;
  final String sharingType;

  const EnrollmentSuccessDialog({
    super.key,
    required this.pg,
    required this.applicantName,
    required this.moveInDate,
    required this.sharingType,
  });

  @override
  Widget build(BuildContext context) {
    final t = context.tokens;

    return Dialog(
      backgroundColor: t.surfacePopover,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(t.cardRadius),
        side: BorderSide(color: t.borderStrong),
      ),
      insetPadding: const EdgeInsets.symmetric(horizontal: 20, vertical: 24),
      child: Padding(
        padding: const EdgeInsets.all(24),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            Container(
              width: 58,
              height: 58,
              decoration: BoxDecoration(
                color: t.success.bg,
                shape: BoxShape.circle,
                border: Border.all(color: t.success.border),
              ),
              child: Icon(
                Icons.check_circle_rounded,
                color: t.success.fg,
                size: 32,
              ),
            ),
            const SizedBox(height: 16),
            Text(
              'Enrollment Request Sent!',
              style: AppTypography.displaySmall(color: t.foreground),
              textAlign: TextAlign.center,
            ),
            const SizedBox(height: 6),
            Text(
              'Your application has been received by PGCity Ops and forwarded to property management.',
              style: AppTypography.bodyMedium(color: t.fgMuted),
              textAlign: TextAlign.center,
            ),
            const SizedBox(height: 20),
            AppGlassCard(
              tone: AppGlassCardTone.subtle,
              padding: const EdgeInsets.all(14),
              child: Column(
                children: [
                  _buildRow(t, 'Property', pg.name),
                  Divider(color: t.hairline, height: 16),
                  _buildRow(t, 'Applicant', applicantName),
                  Divider(color: t.hairline, height: 16),
                  _buildRow(
                    t,
                    'Move-in Date',
                    DateFormat('dd MMM yyyy').format(moveInDate),
                  ),
                  Divider(color: t.hairline, height: 16),
                  _buildRow(t, 'Sharing', sharingType),
                  Divider(color: t.hairline, height: 16),
                  _buildRow(
                    t,
                    'Current Status',
                    'Submitted (Under Review)',
                    isStatus: true,
                  ),
                ],
              ),
            ),
            const SizedBox(height: 20),
            AppGlassButton(
              label: 'Back to Discovery',
              expand: true,
              onPressed: () {
                Navigator.pop(context);
                Navigator.pop(context);
              },
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildRow(
    AppAppearanceTokens t,
    String label,
    String value, {
    bool isStatus = false,
  }) {
    return Row(
      mainAxisAlignment: MainAxisAlignment.spaceBetween,
      children: [
        Text(label, style: AppTypography.bodySmall(color: t.fgMuted)),
        const SizedBox(width: 8),
        if (isStatus)
          AppStatusChip(label: value, tone: AppStatusTone.warning)
        else
          Flexible(
            child: Text(
              value,
              style: AppTypography.titleSmall(color: t.foreground),
              textAlign: TextAlign.end,
              overflow: TextOverflow.ellipsis,
            ),
          ),
      ],
    );
  }
}
