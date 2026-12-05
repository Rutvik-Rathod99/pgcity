import 'package:flutter/material.dart';
import 'package:intl/intl.dart';
import 'package:pgcity/core/constants/app_typography.dart';
import 'package:pgcity/core/theme/appearance_tokens.dart';
import 'package:pgcity/core/utils/currency_formatter.dart';
import 'package:pgcity/data/models/enrollment_model.dart';
import 'package:pgcity/presentation/controllers/app_state.dart';
import 'package:pgcity/presentation/screens/pg_detail/pg_web_screen.dart';
import 'package:pgcity/presentation/widgets/glass_ui.dart';

class MyEnrollmentsScreen extends StatefulWidget {
  final AppState appState;

  const MyEnrollmentsScreen({super.key, required this.appState});

  @override
  State<MyEnrollmentsScreen> createState() => _MyEnrollmentsScreenState();
}

class _MyEnrollmentsScreenState extends State<MyEnrollmentsScreen> {
  String _filter = 'All';

  @override
  Widget build(BuildContext context) {
    final t = context.tokens;
    final topInset = MediaQuery.paddingOf(context).top;
    final allEnrollments = widget.appState.enrollments;

    final filtered = allEnrollments.where((e) {
      if (_filter == 'In Review') {
        return e.status == EnrollmentStatus.underReview;
      }
      if (_filter == 'Accepted') {
        return e.status == EnrollmentStatus.accepted;
      }
      if (_filter == 'Rejected') {
        return e.status == EnrollmentStatus.rejected;
      }
      return true;
    }).toList();

    return Scaffold(
      backgroundColor: t.canvasBg,
      body: AppShellCanvas(
        child: Column(
          children: [
            AppGlassChromeBar(
              padding: EdgeInsets.fromLTRB(6, topInset + 4, 16, 8),
              child: Row(
                children: [
                  IconButton(
                    icon: Icon(Icons.arrow_back_rounded, color: t.foreground),
                    onPressed: () => Navigator.pop(context),
                  ),
                  const SizedBox(width: 4),
                  Expanded(
                    child: Text(
                      '${widget.appState.tr('my_enrollments')} (${allEnrollments.length})',
                      style: AppTypography.titleMedium(color: t.foreground),
                    ),
                  ),
                ],
              ),
            ),

            // Filter Chips Row
            if (allEnrollments.isNotEmpty)
              SingleChildScrollView(
                scrollDirection: Axis.horizontal,
                padding: const EdgeInsets.symmetric(
                  horizontal: 16,
                  vertical: 10,
                ),
                child: Row(
                  children: ['All', 'In Review', 'Accepted', 'Rejected'].map((
                    f,
                  ) {
                    final isSel = _filter == f;
                    return Padding(
                      padding: const EdgeInsets.only(right: 8),
                      child: AppGlassControl(
                        isPill: true,
                        isSelected: isSel,
                        padding: const EdgeInsets.symmetric(
                          horizontal: 14,
                          vertical: 8,
                        ),
                        onTap: () => setState(() => _filter = f),
                        child: Text(
                          f,
                          style: AppTypography.titleSmall(
                            color: isSel ? t.palette.text : t.fgMuted,
                          ).copyWith(fontSize: 12),
                        ),
                      ),
                    );
                  }).toList(),
                ),
              ),

            Expanded(
              child: filtered.isEmpty
                  ? _buildEmptyState(context, t, allEnrollments.isEmpty)
                  : ListView.separated(
                      padding: EdgeInsets.fromLTRB(
                        16,
                        8,
                        16,
                        30 + MediaQuery.paddingOf(context).bottom,
                      ),
                      itemCount: filtered.length,
                      separatorBuilder: (_, _) => SizedBox(height: t.gridGap),
                      itemBuilder: (context, index) {
                        final enr = filtered[index];
                        return _buildEnrollmentCard(context, enr, t);
                      },
                    ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildEnrollmentCard(
    BuildContext context,
    EnrollmentModel enr,
    AppAppearanceTokens t,
  ) {
    return AppGlassCard(
      padding: EdgeInsets.all(t.cardPad),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          // PG Name & Status Badge
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      enr.pgName,
                      style: AppTypography.titleMedium(color: t.foreground),
                    ),
                    const SizedBox(height: 2),
                    Text(
                      'Submitted on ${DateFormat('dd MMM yyyy, hh:mm a').format(enr.submittedAt)}',
                      style: AppTypography.bodySmall(color: t.fgMuted),
                    ),
                  ],
                ),
              ),
              const SizedBox(width: 8),
              _buildStatusBadge(enr.status),
            ],
          ),
          const SizedBox(height: 14),
          Divider(color: t.hairline),
          const SizedBox(height: 10),

          // Details Grid
          Row(
            children: [
              Expanded(
                child: _buildDetailTile(
                  'Room Sharing',
                  enr.sharingType,
                  Icons.meeting_room_outlined,
                  t,
                ),
              ),
              Expanded(
                child: _buildDetailTile(
                  'Monthly Rent',
                  CurrencyFormatter.format(enr.pgRent),
                  Icons.payments_outlined,
                  t,
                  valueColor: t.palette.text,
                ),
              ),
            ],
          ),
          const SizedBox(height: 10),

          Row(
            children: [
              Expanded(
                child: _buildDetailTile(
                  'Move-in Date',
                  DateFormat('dd MMM yyyy').format(enr.moveInDate),
                  Icons.calendar_today_outlined,
                  t,
                ),
              ),
              Expanded(
                child: _buildDetailTile(
                  'Applicant Mobile',
                  enr.applicantPhone,
                  Icons.phone_outlined,
                  t,
                ),
              ),
            ],
          ),
          const SizedBox(height: 14),

          // Action Row
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Text(
                'Application ID: ${enr.id.substring(0, enr.id.length > 12 ? 12 : enr.id.length)}...',
                style: AppTypography.monoLabel(
                  color: t.fgSubtle,
                ).copyWith(fontSize: 10),
              ),
              GestureDetector(
                onTap: () {
                  final pg = widget.appState.allPGs
                      .where((p) => p.id == enr.pgId)
                      .firstOrNull;
                  if (pg != null) {
                    Navigator.push(
                      context,
                      MaterialPageRoute(
                        builder: (_) =>
                            PGWebScreen(pg: pg, appState: widget.appState),
                      ),
                    );
                  } else {
                    ScaffoldMessenger.of(context).showSnackBar(
                      SnackBar(
                        content: Text(
                          'Viewing application details for ${enr.pgName}',
                        ),
                      ),
                    );
                  }
                },
                child: Row(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    Text(
                      'View PG Details',
                      style: TextStyle(
                        fontSize: 12,
                        fontWeight: FontWeight.w700,
                        color: t.palette.text,
                      ),
                    ),
                    const SizedBox(width: 4),
                    Icon(
                      Icons.arrow_forward_ios_rounded,
                      size: 11,
                      color: t.palette.text,
                    ),
                  ],
                ),
              ),
            ],
          ),
        ],
      ),
    );
  }

  Widget _buildDetailTile(
    String label,
    String value,
    IconData icon,
    AppAppearanceTokens t, {
    Color? valueColor,
  }) {
    return Row(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Icon(icon, size: 15, color: t.fgMuted),
        const SizedBox(width: 6),
        Expanded(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                label,
                style: TextStyle(
                  fontSize: 10.5,
                  color: t.fgMuted,
                  fontWeight: FontWeight.w500,
                ),
              ),
              Text(
                value,
                style: TextStyle(
                  fontSize: 12,
                  fontWeight: FontWeight.w700,
                  color: valueColor ?? t.foreground,
                ),
                overflow: TextOverflow.ellipsis,
              ),
            ],
          ),
        ),
      ],
    );
  }

  Widget _buildStatusBadge(EnrollmentStatus status) {
    switch (status) {
      case EnrollmentStatus.underReview:
      case EnrollmentStatus.submitted:
        return AppStatusChip(
          label: status == EnrollmentStatus.submitted
              ? 'Submitted'
              : 'Under Review',
          tone: AppStatusTone.warning,
          icon: Icons.hourglass_top_rounded,
        );
      case EnrollmentStatus.accepted:
        return const AppStatusChip(
          label: 'Accepted',
          tone: AppStatusTone.success,
          icon: Icons.check_circle_outline_rounded,
        );
      case EnrollmentStatus.rejected:
        return const AppStatusChip(
          label: 'Declined',
          tone: AppStatusTone.danger,
          icon: Icons.cancel_outlined,
        );
      case EnrollmentStatus.cancelled:
        return const AppStatusChip(
          label: 'Cancelled',
          tone: AppStatusTone.neutral,
          icon: Icons.cancel_outlined,
        );
    }
  }

  Widget _buildEmptyState(
    BuildContext context,
    AppAppearanceTokens t,
    bool noEnrollmentsAtAll,
  ) {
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
                width: 72,
                height: 72,
                decoration: BoxDecoration(
                  color: t.palette.softBg,
                  border: Border.all(color: t.palette.softBorder),
                  shape: BoxShape.circle,
                ),
                child: Icon(
                  Icons.assignment_outlined,
                  size: 36,
                  color: t.palette.text,
                ),
              ),
              const SizedBox(height: 16),
              Text(
                noEnrollmentsAtAll
                    ? 'No Enrollment Applications Yet'
                    : 'No Applications in this Category',
                style: AppTypography.titleMedium(color: t.foreground),
                textAlign: TextAlign.center,
              ),
              const SizedBox(height: 6),
              Text(
                noEnrollmentsAtAll
                    ? 'When you apply to a PG using "Enroll Now", your application and manager status will appear here.'
                    : 'Try selecting a different filter above.',
                style: AppTypography.bodySmall(color: t.fgMuted),
                textAlign: TextAlign.center,
              ),
              if (noEnrollmentsAtAll) ...[
                const SizedBox(height: 20),
                AppGlassButton(
                  label: 'Explore PGs',
                  icon: Icons.search_rounded,
                  isPill: true,
                  onPressed: () => Navigator.pop(context),
                ),
              ],
            ],
          ),
        ),
      ),
    );
  }
}
