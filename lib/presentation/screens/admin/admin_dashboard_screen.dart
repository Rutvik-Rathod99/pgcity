import 'package:flutter/material.dart';
import 'package:intl/intl.dart';
import 'package:pgcity/core/constants/app_typography.dart';
import 'package:pgcity/core/theme/appearance_tokens.dart';
import 'package:pgcity/core/utils/currency_formatter.dart';
import 'package:pgcity/data/models/enrollment_model.dart';
import 'package:pgcity/data/models/pg_model.dart';
import 'package:pgcity/presentation/controllers/app_state.dart';
import 'package:pgcity/presentation/widgets/glass_ui.dart';
import 'admin_pg_editor_screen.dart';

class AdminDashboardScreen extends StatefulWidget {
  final AppState appState;

  const AdminDashboardScreen({super.key, required this.appState});

  @override
  State<AdminDashboardScreen> createState() => _AdminDashboardScreenState();
}

class _AdminDashboardScreenState extends State<AdminDashboardScreen>
    with SingleTickerProviderStateMixin {
  late TabController _tabController;

  @override
  void initState() {
    super.initState();
    _tabController = TabController(length: 2, vsync: this);
  }

  @override
  void dispose() {
    _tabController.dispose();
    super.dispose();
  }

  void _openAddPG() {
    Navigator.push(
      context,
      MaterialPageRoute(
        builder: (_) => AdminPGEditorScreen(appState: widget.appState),
      ),
    );
  }

  void _openEditPG(PGModel pg) {
    Navigator.push(
      context,
      MaterialPageRoute(
        builder: (_) => AdminPGEditorScreen(pg: pg, appState: widget.appState),
      ),
    );
  }

  void _confirmDeletePG(PGModel pg) {
    final t = context.tokens;
    showDialog(
      context: context,
      builder: (_) => AlertDialog(
        backgroundColor: t.surfacePopover,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(t.cardRadius),
          side: BorderSide(color: t.borderStrong),
        ),
        title: Text(
          'Delete ${pg.name}?',
          style: AppTypography.titleMedium(color: t.foreground),
        ),
        content: Text(
          'This property will be permanently removed from PGCity.',
          style: TextStyle(color: t.fgMuted),
        ),
        actions: [
          AppGlassButton(
            label: 'Cancel',
            variant: AppButtonVariant.light,
            tone: AppButtonTone.neutral,
            isCompact: true,
            onPressed: () => Navigator.pop(context),
          ),
          AppGlassButton(
            label: 'Delete',
            tone: AppButtonTone.danger,
            isCompact: true,
            onPressed: () {
              Navigator.pop(context);
              widget.appState.adminDeletePG(pg.id);
              ScaffoldMessenger.of(
                context,
              ).showSnackBar(SnackBar(content: Text('${pg.name} deleted')));
            },
          ),
        ],
      ),
    );
  }

  void _updateLeadStatus(EnrollmentModel lead, EnrollmentStatus newStatus) {
    final noteController = TextEditingController();
    final t = context.tokens;

    showDialog(
      context: context,
      builder: (_) => AlertDialog(
        backgroundColor: t.surfacePopover,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(t.cardRadius),
          side: BorderSide(color: t.borderStrong),
        ),
        title: Text(
          'Update Lead to ${newStatus.label}',
          style: AppTypography.titleMedium(color: t.foreground),
        ),
        content: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              'Applicant: ${lead.applicantName}\nProperty: ${lead.pgName}\nSharing: ${lead.sharingType}',
              style: AppTypography.bodySmall(color: t.fgMuted),
            ),
            const SizedBox(height: 12),
            TextField(
              controller: noteController,
              style: TextStyle(color: t.foreground),
              decoration: const InputDecoration(
                hintText: 'Add an optional note or confirmation code',
              ),
            ),
          ],
        ),
        actions: [
          AppGlassButton(
            label: 'Cancel',
            variant: AppButtonVariant.light,
            tone: AppButtonTone.neutral,
            isCompact: true,
            onPressed: () => Navigator.pop(context),
          ),
          AppGlassButton(
            label: 'Confirm Update',
            isCompact: true,
            onPressed: () {
              Navigator.pop(context);
              widget.appState.adminUpdateEnrollmentStatus(
                lead.id,
                newStatus,
                note: noteController.text.trim(),
              );
              ScaffoldMessenger.of(context).showSnackBar(
                SnackBar(
                  content: Text('Lead status updated to ${newStatus.label}'),
                ),
              );
            },
          ),
        ],
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final t = context.tokens;
    final topInset = MediaQuery.paddingOf(context).top;
    final state = widget.appState;
    final allPGs = state.allPGs;
    final enrollments = state.enrollments;

    // Metrics calculations
    final totalViews = allPGs.fold<int>(0, (sum, pg) => sum + pg.viewsCount);
    final totalUnlocks = allPGs.fold<int>(
      0,
      (sum, pg) => sum + pg.contactUnlocksCount,
    );
    final totalLikes = allPGs.fold<int>(0, (sum, pg) => sum + pg.likesCount);

    return Scaffold(
      backgroundColor: t.canvasBg,
      body: AppShellCanvas(
        child: Column(
          children: [
            AppGlassChromeBar(
              padding: EdgeInsets.fromLTRB(6, topInset + 4, 10, 0),
              child: Column(
                mainAxisSize: MainAxisSize.min,
                children: [
                  Row(
                    children: [
                      if (Navigator.canPop(context))
                        IconButton(
                          icon: Icon(
                            Icons.arrow_back_rounded,
                            color: t.foreground,
                          ),
                          onPressed: () => Navigator.pop(context),
                        )
                      else
                        const SizedBox(width: 10),
                      Icon(
                        Icons.admin_panel_settings_rounded,
                        color: t.palette.text,
                        size: 20,
                      ),
                      const SizedBox(width: 8),
                      Expanded(
                        child: Text(
                          'PGCity Admin Console',
                          style: AppTypography.titleMedium(color: t.foreground),
                        ),
                      ),
                      IconButton(
                        icon: Icon(
                          Icons.add_circle_rounded,
                          color: t.palette.text,
                          size: 24,
                        ),
                        tooltip: 'Onboard New PG',
                        onPressed: _openAddPG,
                      ),
                    ],
                  ),
                  TabBar(
                    controller: _tabController,
                    indicatorColor: t.palette.solidBg,
                    indicatorWeight: 2.5,
                    dividerColor: t.hairline,
                    labelColor: t.palette.text,
                    unselectedLabelColor: t.fgMuted,
                    tabs: [
                      Tab(text: 'Properties (${allPGs.length})'),
                      Tab(text: 'Enrollment Leads (${enrollments.length})'),
                    ],
                  ),
                ],
              ),
            ),

            // KPI Metric Bar (PRD Section 20.1)
            Padding(
              padding: const EdgeInsets.fromLTRB(16, 12, 16, 4),
              child: AppGlassCard(
                tone: AppGlassCardTone.accent,
                padding: const EdgeInsets.symmetric(
                  horizontal: 8,
                  vertical: 12,
                ),
                child: Row(
                  children: [
                    Expanded(
                      child: _buildKpiItem('Total PGs', '${allPGs.length}', t),
                    ),
                    Expanded(
                      child: _buildKpiItem('Total Views', '$totalViews', t),
                    ),
                    Expanded(
                      child: _buildKpiItem(
                        'Contact Unlocks',
                        '$totalUnlocks',
                        t,
                      ),
                    ),
                    Expanded(
                      child: _buildKpiItem('Total Likes', '$totalLikes', t),
                    ),
                  ],
                ),
              ),
            ),

            // Tabs Body
            Expanded(
              child: TabBarView(
                controller: _tabController,
                children: [
                  // Tab 1: PGs Management
                  _buildPGsList(allPGs, t),

                  // Tab 2: Leads Management
                  _buildLeadsList(enrollments, t),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildKpiItem(String label, String value, AppAppearanceTokens t) {
    return Column(
      mainAxisSize: MainAxisSize.min,
      children: [
        FittedBox(
          fit: BoxFit.scaleDown,
          child: Text(
            value,
            style: AppTypography.displaySmall(
              color: t.palette.text,
            ).copyWith(fontSize: 16),
          ),
        ),
        const SizedBox(height: 2),
        FittedBox(
          fit: BoxFit.scaleDown,
          child: Text(
            label,
            style: AppTypography.monoLabel(
              color: t.fgMuted,
            ).copyWith(fontSize: 9),
          ),
        ),
      ],
    );
  }

  Widget _buildPGsList(List<PGModel> pgs, AppAppearanceTokens t) {
    return ListView.separated(
      padding: EdgeInsets.fromLTRB(
        16,
        12,
        16,
        24 + MediaQuery.paddingOf(context).bottom,
      ),
      itemCount: pgs.length,
      separatorBuilder: (_, _) => SizedBox(height: t.gridGap),
      itemBuilder: (context, index) {
        final pg = pgs[index];
        return AppGlassCard(
          padding: EdgeInsets.all(t.cardPad),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                children: [
                  ClipRRect(
                    borderRadius: BorderRadius.circular(10),
                    child: Image.network(
                      pg.photos.isNotEmpty ? pg.photos.first : '',
                      width: 60,
                      height: 60,
                      fit: BoxFit.cover,
                      errorBuilder: (_, _, _) => Container(
                        width: 60,
                        height: 60,
                        color: t.surfaceSubtle,
                        child: Icon(Icons.apartment_rounded, color: t.fgMuted),
                      ),
                    ),
                  ),
                  const SizedBox(width: 12),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Row(
                          children: [
                            Expanded(
                              child: Text(
                                pg.name,
                                style: AppTypography.titleMedium(
                                  color: t.foreground,
                                ),
                                overflow: TextOverflow.ellipsis,
                              ),
                            ),
                            if (pg.isVerified)
                              Icon(
                                Icons.verified_rounded,
                                size: 16,
                                color: t.success.fg,
                              ),
                          ],
                        ),
                        Text(
                          '${pg.type.label} · ${pg.locality}',
                          style: AppTypography.bodySmall(color: t.fgMuted),
                        ),
                        const SizedBox(height: 4),
                        Row(
                          children: [
                            AppStatusChip(
                              label: pg.verificationStatus.label.toUpperCase(),
                              tone:
                                  pg.verificationStatus ==
                                      PGVerificationStatus.published
                                  ? AppStatusTone.success
                                  : AppStatusTone.warning,
                            ),
                            const SizedBox(width: 8),
                            Text(
                              CurrencyFormatter.format(pg.monthlyRent),
                              style: AppTypography.monoPrice(
                                color: t.palette.text,
                              ).copyWith(fontSize: 12),
                            ),
                          ],
                        ),
                      ],
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 10),
              Divider(color: t.hairline),
              Row(
                children: [
                  Expanded(
                    child: Text(
                      '👁 ${pg.viewsCount} · 📞 ${pg.contactUnlocksCount} · 📝 ${pg.enrollmentsCount} leads',
                      style: AppTypography.monoBadge(
                        color: t.fgMuted,
                      ).copyWith(fontSize: 10),
                      overflow: TextOverflow.ellipsis,
                    ),
                  ),
                  const SizedBox(width: 6),
                  IconButton(
                    icon: Icon(
                      Icons.edit_outlined,
                      size: 18,
                      color: t.foreground,
                    ),
                    tooltip: 'Edit Listing',
                    padding: EdgeInsets.zero,
                    constraints: const BoxConstraints(),
                    onPressed: () => _openEditPG(pg),
                  ),
                  const SizedBox(width: 12),
                  IconButton(
                    icon: Icon(
                      Icons.delete_outline_rounded,
                      size: 18,
                      color: t.danger.fg,
                    ),
                    tooltip: 'Delete Listing',
                    padding: EdgeInsets.zero,
                    constraints: const BoxConstraints(),
                    onPressed: () => _confirmDeletePG(pg),
                  ),
                ],
              ),
            ],
          ),
        );
      },
    );
  }

  Widget _buildLeadsList(List<EnrollmentModel> leads, AppAppearanceTokens t) {
    if (leads.isEmpty) {
      return Center(
        child: Text(
          'No enrollment leads received yet.',
          style: AppTypography.bodyMedium(color: t.fgMuted),
        ),
      );
    }

    return ListView.separated(
      padding: EdgeInsets.fromLTRB(
        16,
        12,
        16,
        24 + MediaQuery.paddingOf(context).bottom,
      ),
      itemCount: leads.length,
      separatorBuilder: (_, _) => SizedBox(height: t.gridGap),
      itemBuilder: (context, index) {
        final lead = leads[index];
        return AppGlassCard(
          padding: EdgeInsets.all(t.cardPad),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          lead.applicantName,
                          style: AppTypography.titleMedium(color: t.foreground),
                        ),
                        Text(
                          '${lead.applicantPhone} · ${lead.applicantEmail}',
                          style: AppTypography.bodySmall(color: t.fgMuted),
                        ),
                      ],
                    ),
                  ),
                  const SizedBox(width: 8),
                  AppStatusChip(
                    label: lead.status.label,
                    tone: _statusTone(lead.status),
                  ),
                ],
              ),
              const SizedBox(height: 10),
              Container(
                padding: const EdgeInsets.all(10),
                decoration: BoxDecoration(
                  color: t.surfaceSubtle,
                  borderRadius: BorderRadius.circular(t.controlRadius),
                  border: Border.all(color: t.hairline),
                ),
                child: Column(
                  children: [
                    _buildLeadDetailRow('Property', lead.pgName, t),
                    _buildLeadDetailRow('Sharing Type', lead.sharingType, t),
                    _buildLeadDetailRow(
                      'Move-in Date',
                      DateFormat('dd MMM yyyy').format(lead.moveInDate),
                      t,
                    ),
                    _buildLeadDetailRow('Occupation', lead.occupation, t),
                    if (lead.message.isNotEmpty)
                      _buildLeadDetailRow('Message', lead.message, t),
                  ],
                ),
              ),
              const SizedBox(height: 12),
              // Action Buttons: Accept / Reject
              Row(
                mainAxisAlignment: MainAxisAlignment.end,
                children: [
                  AppGlassButton(
                    label: 'Reject Lead',
                    variant: AppButtonVariant.bordered,
                    tone: AppButtonTone.danger,
                    isCompact: true,
                    onPressed: () =>
                        _updateLeadStatus(lead, EnrollmentStatus.rejected),
                  ),
                  const SizedBox(width: 8),
                  AppGlassButton(
                    label: 'Accept Lead',
                    tone: AppButtonTone.success,
                    isCompact: true,
                    onPressed: () =>
                        _updateLeadStatus(lead, EnrollmentStatus.accepted),
                  ),
                ],
              ),
            ],
          ),
        );
      },
    );
  }

  Widget _buildLeadDetailRow(
    String label,
    String value,
    AppAppearanceTokens t,
  ) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 2),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(label, style: AppTypography.bodySmall(color: t.fgMuted)),
          const SizedBox(width: 12),
          Expanded(
            child: Text(
              value,
              textAlign: TextAlign.end,
              style: AppTypography.titleSmall(color: t.foreground),
              overflow: TextOverflow.ellipsis,
              maxLines: 2,
            ),
          ),
        ],
      ),
    );
  }

  AppStatusTone _statusTone(EnrollmentStatus status) {
    switch (status) {
      case EnrollmentStatus.underReview:
        return AppStatusTone.warning;
      case EnrollmentStatus.accepted:
        return AppStatusTone.success;
      case EnrollmentStatus.rejected:
      case EnrollmentStatus.cancelled:
        return AppStatusTone.danger;
      case EnrollmentStatus.submitted:
        return AppStatusTone.info;
    }
  }
}
