import 'package:flutter/material.dart';
import 'package:pgcity/core/constants/app_colors.dart';
import 'package:pgcity/core/constants/app_typography.dart';
import 'package:pgcity/core/theme/appearance_tokens.dart';
import 'package:pgcity/data/models/enrollment_model.dart';
import 'package:pgcity/data/models/user_model.dart';
import 'package:pgcity/presentation/controllers/app_state.dart';
import 'package:pgcity/presentation/screens/admin/admin_dashboard_screen.dart';
import 'package:pgcity/presentation/screens/ai_assistant/pg_ai_assistant_screen.dart';
import 'package:pgcity/presentation/screens/auth/login_screen.dart';
import 'package:pgcity/presentation/screens/community/community_qa_modal.dart';
import 'package:pgcity/presentation/screens/compare/pg_compare_screen.dart';
import 'package:pgcity/presentation/screens/food/tiffin_menu_screen.dart';
import 'package:pgcity/presentation/screens/profile/appearance_settings_screen.dart';
import 'package:pgcity/presentation/screens/profile/my_enrollments_screen.dart';
import 'package:pgcity/presentation/screens/profile/rent_receipts_screen.dart';
import 'package:pgcity/presentation/screens/roommates/roommate_finder_screen.dart';
import 'package:pgcity/presentation/screens/safety/safety_center_modal.dart';
import 'package:pgcity/presentation/widgets/appearance_quick_controls.dart';
import 'package:pgcity/presentation/widgets/glass_ui.dart';
import 'edit_profile_sheet.dart';
import 'help_support_modal.dart';
import 'in_app_rating_modal.dart';
import 'privacy_policy_modal.dart';
import 'terms_conditions_modal.dart';

class ProfileScreen extends StatelessWidget {
  final AppState appState;

  const ProfileScreen({super.key, required this.appState});

  void _openLoginScreen(BuildContext context) {
    Navigator.push(
      context,
      MaterialPageRoute(builder: (_) => LoginScreen(appState: appState)),
    );
  }

  void _openEditProfile(BuildContext context) {
    if (!appState.isLoggedIn) {
      _openLoginScreen(context);
      return;
    }
    showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      backgroundColor: Colors.transparent,
      builder: (_) => EditProfileSheet(appState: appState),
    );
  }

  void _openAiAssistant(BuildContext context) {
    Navigator.push(
      context,
      MaterialPageRoute(
        builder: (_) => PGAiAssistantScreen(appState: appState),
      ),
    );
  }

  void _openTiffinMenu(BuildContext context) {
    Navigator.push(
      context,
      MaterialPageRoute(builder: (_) => TiffinMenuScreen(appState: appState)),
    );
  }

  void _openSafetyCenter(BuildContext context) {
    showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      backgroundColor: Colors.transparent,
      builder: (_) => SafetyCenterModal(appState: appState),
    );
  }

  void _openCommunityQA(BuildContext context) {
    showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      backgroundColor: Colors.transparent,
      builder: (_) => CommunityQAModal(appState: appState),
    );
  }

  void _openAppearanceSettings(BuildContext context) {
    Navigator.push(
      context,
      MaterialPageRoute(
        builder: (_) => AppearanceSettingsScreen(appState: appState),
      ),
    );
  }

  void _openInAppRating(BuildContext context) {
    showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      backgroundColor: Colors.transparent,
      builder: (_) => InAppRatingModal(appState: appState),
    );
  }

  void _openTermsConditions(BuildContext context) {
    Navigator.push(
      context,
      MaterialPageRoute(builder: (_) => const TermsConditionsModal()),
    );
  }

  void _openPrivacyPolicy(BuildContext context) {
    Navigator.push(
      context,
      MaterialPageRoute(builder: (_) => const PrivacyPolicyModal()),
    );
  }

  void _openHelpSupport(BuildContext context) {
    Navigator.push(
      context,
      MaterialPageRoute(builder: (_) => const HelpSupportModal()),
    );
  }

  void _confirmLogout(BuildContext context) {
    final t = context.tokens;
    showDialog(
      context: context,
      builder: (_) => AlertDialog(
        title: Text(
          'Log Out from PGCity?',
          style: AppTypography.titleMedium(color: t.foreground),
        ),
        content: Text(
          'You will be signed out on this device. You can explore PGs as a guest or sign in anytime.',
          style: AppTypography.bodySmall(color: t.fgMuted),
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(context),
            child: const Text('Cancel'),
          ),
          ElevatedButton(
            onPressed: () async {
              Navigator.pop(context);
              await appState.logoutUser();
              if (context.mounted) {
                ScaffoldMessenger.of(context).showSnackBar(
                  SnackBar(
                    content: const Text('Logged out successfully.'),
                    backgroundColor: t.palette.solidBg,
                  ),
                );
              }
            },
            child: const Text('Log Out'),
          ),
        ],
      ),
    );
  }

  void _confirmDeleteAppleAccount(BuildContext context) {
    final t = context.tokens;
    showDialog(
      context: context,
      builder: (_) => AlertDialog(
        title: Row(
          children: [
            Icon(Icons.apple_rounded, color: t.foreground, size: 24),
            const SizedBox(width: 8),
            Expanded(
              child: Text(
                'Delete Apple Account?',
                style: AppTypography.titleMedium(color: t.danger.fg),
              ),
            ),
          ],
        ),
        content: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              'Under Apple App Store Guideline 5.1.1(v) and DPDP Act 2023:',
              style: AppTypography.titleSmall(color: t.foreground),
            ),
            const SizedBox(height: 8),
            Text(
              '• Your Apple Sign-In authorization token will be permanently revoked.\n'
              '• All profile information, saved bookings, unlocked owner contacts, and enrollment history will be erased from our servers immediately.\n'
              '• This action is permanent and irreversible.',
              style: AppTypography.bodySmall(color: t.fgMuted),
            ),
          ],
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(context),
            child: const Text('Cancel'),
          ),
          ElevatedButton(
            onPressed: () async {
              Navigator.pop(context);
              await appState.deleteAppleAccount();
              if (context.mounted) {
                ScaffoldMessenger.of(context).showSnackBar(
                  SnackBar(
                    content: const Text(
                      'Apple ID account & tokens permanently deleted.',
                    ),
                    backgroundColor: t.danger.fg,
                  ),
                );
              }
            },
            style: ElevatedButton.styleFrom(
              backgroundColor: AppColors.error,
              foregroundColor: Colors.white,
            ),
            child: const Text('Delete Apple Account'),
          ),
        ],
      ),
    );
  }

  void _confirmDeleteAccount(BuildContext context) {
    final t = context.tokens;
    showDialog(
      context: context,
      builder: (_) => AlertDialog(
        title: Text(
          'Delete Account?',
          style: AppTypography.titleMedium(color: t.danger.fg),
        ),
        content: Text(
          'Under the DPDP Act 2023, this will permanently erase your profile, personal details, unlocked contact history, and enrollment records from our servers. This action cannot be undone.',
          style: AppTypography.bodySmall(color: t.fgMuted),
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(context),
            child: const Text('Cancel'),
          ),
          ElevatedButton(
            onPressed: () async {
              Navigator.pop(context);
              await appState.deleteAccount();
              if (context.mounted) {
                ScaffoldMessenger.of(context).showSnackBar(
                  SnackBar(
                    content: const Text('Account and data permanently erased.'),
                    backgroundColor: t.danger.fg,
                  ),
                );
              }
            },
            style: ElevatedButton.styleFrom(
              backgroundColor: AppColors.error,
              foregroundColor: Colors.white,
            ),
            child: const Text('Confirm Delete'),
          ),
        ],
      ),
    );
  }

  String _surfaceLabel(AppSurfaceStyle style) {
    switch (style) {
      case AppSurfaceStyle.glass:
        return appState.tr('surfaceGlass');
      case AppSurfaceStyle.ivory:
        return appState.tr('surfaceIvory');
      case AppSurfaceStyle.crisp:
        return appState.tr('surfaceCrisp');
      case AppSurfaceStyle.tinted:
        return appState.tr('surfaceTinted');
    }
  }

  @override
  Widget build(BuildContext context) {
    final t = context.tokens;
    final user = appState.currentUser;
    final isLoggedIn = appState.isLoggedIn;
    final enrollments = appState.enrollments;
    final colorLoc = appState.colorTheme.localized(appState.appLanguage);

    return Scaffold(
      backgroundColor: t.canvasBg,
      body: AppShellCanvas(
        child: Column(
          children: [
            AppGlassChromeBar(
              padding: EdgeInsets.fromLTRB(
                16,
                MediaQuery.of(context).padding.top + 10,
                10,
                12,
              ),
              child: Row(
                children: [
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          'PGCITY / ACCOUNT WORKSPACE',
                          style: AppTypography.monoBadge(
                            color: t.palette.text,
                          ).copyWith(fontSize: 9.5, letterSpacing: 0.7),
                        ),
                        Text(
                          appState.tr('my_profile'),
                          style: AppTypography.displaySmall(
                            color: t.foreground,
                          ),
                        ),
                      ],
                    ),
                  ),
                  AppearanceQuickControls(appState: appState),
                  IconButton(
                    icon: Icon(
                      Icons.admin_panel_settings_rounded,
                      color: t.palette.text,
                    ),
                    tooltip: 'Admin Management',
                    onPressed: () {
                      Navigator.push(
                        context,
                        MaterialPageRoute(
                          builder: (_) =>
                              AdminDashboardScreen(appState: appState),
                        ),
                      );
                    },
                  ),
                ],
              ),
            ),
            Expanded(
              child: ListView(
                padding: EdgeInsets.fromLTRB(16, 14, 16, 36 + t.pageGap),
                children: [
                  // 1. User Header with Initials / Guest Banner
                  if (!isLoggedIn)
                    AppGlassCard(
                      tone: AppGlassCardTone.elevated,
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Row(
                            children: [
                              Container(
                                width: 46,
                                height: 46,
                                decoration: BoxDecoration(
                                  color: t.palette.solidBg,
                                  borderRadius: BorderRadius.circular(
                                    t.controlRadius,
                                  ),
                                ),
                                child: Icon(
                                  Icons.person_outline_rounded,
                                  color: t.palette.solidText,
                                  size: 24,
                                ),
                              ),
                              const SizedBox(width: 12),
                              Expanded(
                                child: Column(
                                  crossAxisAlignment: CrossAxisAlignment.start,
                                  children: [
                                    Text(
                                      appState.tr('guest_user'),
                                      style: AppTypography.titleMedium(
                                        color: t.foreground,
                                      ),
                                    ),
                                    const SizedBox(height: 2),
                                    Text(
                                      appState.tr('sign_in_desc'),
                                      style: AppTypography.bodySmall(
                                        color: t.fgMuted,
                                      ),
                                    ),
                                  ],
                                ),
                              ),
                            ],
                          ),
                          const SizedBox(height: 14),
                          AppGlassButton(
                            label: appState.tr('sign_in_cta'),
                            icon: Icons.login_rounded,
                            expand: true,
                            onPressed: () => _openLoginScreen(context),
                          ),
                        ],
                      ),
                    )
                  else
                    AppGlassCard(
                      tone: AppGlassCardTone.elevated,
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Row(
                            children: [
                              Container(
                                width: 54,
                                height: 54,
                                decoration: BoxDecoration(
                                  gradient: appState.colorTheme.gradient,
                                  shape: BoxShape.circle,
                                ),
                                child: Center(
                                  child: Text(
                                    user?.initials ?? 'G',
                                    style: AppTypography.displaySmall(
                                      color: Colors.white,
                                    ),
                                  ),
                                ),
                              ),
                              const SizedBox(width: 14),
                              Expanded(
                                child: Column(
                                  crossAxisAlignment: CrossAxisAlignment.start,
                                  children: [
                                    Row(
                                      children: [
                                        Flexible(
                                          child: Text(
                                            user?.fullName ?? 'Resident',
                                            style: AppTypography.titleMedium(
                                              color: t.foreground,
                                            ),
                                            overflow: TextOverflow.ellipsis,
                                          ),
                                        ),
                                        if (user?.isVerified == true) ...[
                                          const SizedBox(width: 6),
                                          Icon(
                                            Icons.verified_rounded,
                                            size: 16,
                                            color: t.success.fg,
                                          ),
                                        ],
                                      ],
                                    ),
                                    const SizedBox(height: 2),
                                    Text(
                                      user?.mobileNumber.isNotEmpty == true
                                          ? user!.mobileNumber
                                          : (user?.email ?? 'No contact saved'),
                                      style: AppTypography.bodySmall(
                                        color: t.fgMuted,
                                      ),
                                    ),
                                    Text(
                                      user?.occupation ??
                                          'Student / Professional',
                                      style: AppTypography.bodySmall(
                                        color: t.palette.text,
                                      ).copyWith(fontWeight: FontWeight.w600),
                                    ),
                                  ],
                                ),
                              ),
                              IconButton(
                                onPressed: () => _openEditProfile(context),
                                icon: Icon(
                                  Icons.edit_outlined,
                                  size: 20,
                                  color: t.palette.text,
                                ),
                                tooltip: 'Edit Profile',
                              ),
                            ],
                          ),
                          const SizedBox(height: 10),
                          _buildAuthProviderBadge(
                            t,
                            user?.authProvider ?? AuthProvider.phoneOtp,
                          ),
                        ],
                      ),
                    ),
                  SizedBox(height: t.pageGap),

                  // 2. SchoolzOk Liquid Glass Appearance Card (Live Summary + Quick Settings)
                  AppGlassCard(
                    onTap: () => _openAppearanceSettings(context),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Row(
                          children: [
                            Container(
                              width: 40,
                              height: 40,
                              decoration: BoxDecoration(
                                color: t.palette.solidBg,
                                borderRadius: BorderRadius.circular(
                                  t.controlRadius,
                                ),
                              ),
                              child: Icon(
                                Icons.palette_outlined,
                                color: t.palette.solidText,
                                size: 20,
                              ),
                            ),
                            const SizedBox(width: 12),
                            Expanded(
                              child: Column(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  Text(
                                    appState.tr('appearance'),
                                    style: AppTypography.titleMedium(
                                      color: t.foreground,
                                    ).copyWith(fontWeight: FontWeight.w700),
                                  ),
                                  Text(
                                    '${_surfaceLabel(appState.surfaceStyle)} · ${colorLoc.name} · ${appState.appFont.label}',
                                    style: AppTypography.bodySmall(
                                      color: t.fgMuted,
                                    ),
                                    overflow: TextOverflow.ellipsis,
                                  ),
                                ],
                              ),
                            ),
                            Icon(Icons.chevron_right_rounded, color: t.fgMuted),
                          ],
                        ),
                        const SizedBox(height: 12),
                        Wrap(
                          spacing: 6,
                          runSpacing: 6,
                          children: [
                            AppStatusChip(
                              label: _surfaceLabel(appState.surfaceStyle),
                              tone: AppStatusTone.primary,
                            ),
                            if (appState.isGlassActive)
                              AppStatusChip(
                                label: '${appState.glassTransparency}% GLASS',
                                tone: AppStatusTone.neutral,
                              ),
                            AppStatusChip(
                              label: appState.density.id.toUpperCase(),
                              tone: AppStatusTone.neutral,
                            ),
                            AppStatusChip(
                              label: appState.cornerRadius.id.toUpperCase(),
                              tone: AppStatusTone.neutral,
                            ),
                          ],
                        ),
                      ],
                    ),
                  ),
                  SizedBox(height: t.pageGap),

                  // 3. Resident Tools & Ecosystem Section
                  Text(
                    'Resident Tools & Community',
                    style: AppTypography.titleLarge(color: t.foreground),
                  ),
                  const SizedBox(height: 10),

                  AppGlassCard(
                    padding: EdgeInsets.zero,
                    child: Column(
                      children: [
                        _buildAccountTile(
                          t: t,
                          icon: Icons.assignment_outlined,
                          title: appState.tr('my_enrollments'),
                          subtitle: enrollments.isEmpty
                              ? 'No active applications yet'
                              : '${enrollments.length} application${enrollments.length > 1 ? 's' : ''} (${enrollments.where((e) => e.status == EnrollmentStatus.underReview).length} in review)',
                          iconColor: t.info.fg,
                          onTap: () {
                            Navigator.push(
                              context,
                              MaterialPageRoute(
                                builder: (_) =>
                                    MyEnrollmentsScreen(appState: appState),
                              ),
                            );
                          },
                        ),
                        Divider(color: t.hairline),
                        _buildAccountTile(
                          t: t,
                          icon: Icons.auto_awesome_rounded,
                          title: appState.tr('ai_assistant'),
                          subtitle:
                              '24x7 intelligent PG finder & local city guide',
                          iconColor: t.palette.text,
                          onTap: () => _openAiAssistant(context),
                        ),
                        Divider(color: t.hairline),
                        _buildAccountTile(
                          t: t,
                          icon: Icons.people_alt_rounded,
                          title: appState.tr('find_roommates'),
                          subtitle:
                              'Find compatible flatmates by college, diet & habits',
                          iconColor: t.success.fg,
                          onTap: () {
                            Navigator.push(
                              context,
                              MaterialPageRoute(
                                builder: (_) =>
                                    RoommateFinderScreen(appState: appState),
                              ),
                            );
                          },
                        ),
                        Divider(color: t.hairline),
                        _buildAccountTile(
                          t: t,
                          icon: Icons.compare_arrows_rounded,
                          title: appState.tr('compare_pgs'),
                          subtitle:
                              '${appState.comparePGIds.length} properties selected for comparison',
                          iconColor: t.warning.fg,
                          onTap: () {
                            Navigator.push(
                              context,
                              MaterialPageRoute(
                                builder: (_) =>
                                    PGCompareScreen(appState: appState),
                              ),
                            );
                          },
                        ),
                        Divider(color: t.hairline),
                        _buildAccountTile(
                          t: t,
                          icon: Icons.restaurant_menu_rounded,
                          title: appState.tr('tiffin_menu'),
                          subtitle:
                              '7-day breakfast, lunch & dinner with Jain options',
                          iconColor: t.warning.fg,
                          onTap: () => _openTiffinMenu(context),
                        ),
                        Divider(color: t.hairline),
                        _buildAccountTile(
                          t: t,
                          icon: Icons.shield_rounded,
                          title: appState.tr('safety_sos'),
                          subtitle:
                              '1-tap GPS dispatch, 1091 helpline & police directory',
                          iconColor: t.danger.fg,
                          onTap: () => _openSafetyCenter(context),
                        ),
                        Divider(color: t.hairline),
                        _buildAccountTile(
                          t: t,
                          icon: Icons.forum_rounded,
                          title: appState.tr('community_qa'),
                          subtitle:
                              'Real questions & answers from verified residents',
                          iconColor: t.success.fg,
                          onTap: () => _openCommunityQA(context),
                        ),
                        Divider(color: t.hairline),
                        _buildAccountTile(
                          t: t,
                          icon: Icons.receipt_long_rounded,
                          title: appState.tr('rental_agreement'),
                          subtitle:
                              'Signed tenancy contracts & monthly HRA receipts',
                          iconColor: t.palette.text,
                          onTap: () {
                            Navigator.push(
                              context,
                              MaterialPageRoute(
                                builder: (_) =>
                                    RentReceiptsScreen(appState: appState),
                              ),
                            );
                          },
                        ),
                      ],
                    ),
                  ),
                  SizedBox(height: t.pageGap),

                  // 4. Account & Preferences Section
                  Text(
                    appState.tr('account_settings'),
                    style: AppTypography.titleLarge(color: t.foreground),
                  ),
                  const SizedBox(height: 10),

                  AppGlassCard(
                    padding: EdgeInsets.zero,
                    child: Column(
                      children: [
                        ListTile(
                          leading: Container(
                            padding: const EdgeInsets.all(8),
                            decoration: BoxDecoration(
                              color: t.success.bg,
                              borderRadius: BorderRadius.circular(8),
                            ),
                            child: Icon(
                              Icons.fingerprint_rounded,
                              size: 20,
                              color: t.success.fg,
                            ),
                          ),
                          title: Text(
                            'Biometric Quick Unlock',
                            style: AppTypography.titleSmall(
                              color: t.foreground,
                            ),
                          ),
                          subtitle: Text(
                            'Use Face ID / Fingerprint to open app securely',
                            style: AppTypography.bodySmall(color: t.fgMuted),
                          ),
                          trailing: Switch(
                            value: appState.isBiometricEnabled,
                            onChanged: (val) async {
                              await appState.setBiometricEnabled(val);
                              if (context.mounted) {
                                ScaffoldMessenger.of(context).showSnackBar(
                                  SnackBar(
                                    content: Text(
                                      val
                                          ? 'Biometric authentication enabled.'
                                          : 'Biometric authentication disabled.',
                                    ),
                                    backgroundColor: t.palette.solidBg,
                                  ),
                                );
                              }
                            },
                          ),
                        ),
                        Divider(color: t.hairline),
                        _buildAccountTile(
                          t: t,
                          icon: Icons.palette_outlined,
                          title: 'Appearance, Glass UI & Language',
                          subtitle:
                              '${_surfaceLabel(appState.surfaceStyle)} · ${colorLoc.name} · ${appState.appFont.label}',
                          iconColor: t.palette.text,
                          onTap: () => _openAppearanceSettings(context),
                        ),
                        Divider(color: t.hairline),
                        _buildAccountTile(
                          t: t,
                          icon: Icons.star_rate_rounded,
                          title: appState.tr('in_app_rating'),
                          subtitle: appState.userAppRating != null
                              ? 'Your Rating: ${'⭐' * appState.userAppRating!}'
                              : '5-star feedback & reviews',
                          iconColor: t.warning.fg,
                          onTap: () => _openInAppRating(context),
                        ),
                        Divider(color: t.hairline),
                        _buildAccountTile(
                          t: t,
                          icon: Icons.description_outlined,
                          title: appState.tr('terms_conditions'),
                          subtitle: '7-clause terms of service & user rules',
                          onTap: () => _openTermsConditions(context),
                        ),
                        Divider(color: t.hairline),
                        _buildAccountTile(
                          t: t,
                          icon: Icons.privacy_tip_outlined,
                          title: appState.tr('privacy_policy'),
                          subtitle: 'Digital Personal Data Protection Act 2023',
                          onTap: () => _openPrivacyPolicy(context),
                        ),
                        Divider(color: t.hairline),
                        _buildAccountTile(
                          t: t,
                          icon: Icons.headset_mic_outlined,
                          title: 'Help, FAQ & WhatsApp Support',
                          subtitle: 'Direct support team in Ahmedabad',
                          onTap: () => _openHelpSupport(context),
                        ),
                        Divider(color: t.hairline),
                        _buildAccountTile(
                          t: t,
                          icon: Icons.admin_panel_settings_outlined,
                          title: appState.tr('admin_portal'),
                          subtitle: 'PG inventory management & lead review',
                          onTap: () {
                            Navigator.push(
                              context,
                              MaterialPageRoute(
                                builder: (_) =>
                                    AdminDashboardScreen(appState: appState),
                              ),
                            );
                          },
                        ),
                        if (user?.isAppleUser == true) ...[
                          Divider(color: t.hairline),
                          _buildAccountTile(
                            t: t,
                            icon: Icons.apple_rounded,
                            title: appState.tr('delete_apple_account'),
                            subtitle:
                                'Revoke Apple token & erase personal data',
                            titleColor: t.danger.fg,
                            iconColor: t.danger.fg,
                            onTap: () => _confirmDeleteAppleAccount(context),
                          ),
                        ] else if (isLoggedIn) ...[
                          Divider(color: t.hairline),
                          _buildAccountTile(
                            t: t,
                            icon: Icons.delete_outline_rounded,
                            title: appState.tr('delete_account'),
                            subtitle: 'Right to erasure under DPDP Act 2023',
                            titleColor: t.danger.fg,
                            iconColor: t.danger.fg,
                            onTap: () => _confirmDeleteAccount(context),
                          ),
                        ],
                        if (isLoggedIn) ...[
                          Divider(color: t.hairline),
                          _buildAccountTile(
                            t: t,
                            icon: Icons.logout_rounded,
                            title: appState.tr('log_out'),
                            subtitle: 'Sign out of current account',
                            titleColor: t.danger.fg,
                            iconColor: t.danger.fg,
                            onTap: () => _confirmLogout(context),
                          ),
                        ],
                        Divider(color: t.hairline),
                        _buildAccountTile(
                          t: t,
                          icon: Icons.refresh_rounded,
                          title: 'Reset All Demo Data',
                          subtitle: 'Restore curated seed PGs & enrollments',
                          onTap: () async {
                            await appState.resetAllData();
                            if (context.mounted) {
                              ScaffoldMessenger.of(context).showSnackBar(
                                SnackBar(
                                  content: const Text(
                                    'All data reset to curated seed state.',
                                  ),
                                  backgroundColor: t.palette.solidBg,
                                ),
                              );
                            }
                          },
                        ),
                      ],
                    ),
                  ),
                  SizedBox(height: t.pageGap),

                  // 5. App Version Card
                  AppGlassCard(
                    padding: const EdgeInsets.symmetric(
                      horizontal: 16,
                      vertical: 14,
                    ),
                    child: Row(
                      children: [
                        Container(
                          width: 36,
                          height: 36,
                          decoration: BoxDecoration(
                            color: t.palette.solidBg,
                            borderRadius: BorderRadius.circular(10),
                          ),
                          child: Icon(
                            Icons.verified_user_outlined,
                            color: t.palette.solidText,
                            size: 20,
                          ),
                        ),
                        const SizedBox(width: 12),
                        Expanded(
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text(
                                'PGCity App Version ${appState.appVersion}',
                                style: AppTypography.titleSmall(
                                  color: t.foreground,
                                ),
                              ),
                              Text(
                                'Build ${appState.appBuildNumber} · Ahmedabad Liquid Glass Edition',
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
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildAuthProviderBadge(AppAppearanceTokens t, AuthProvider provider) {
    IconData icon;
    String label;
    Color bg;
    Color fg;

    switch (provider) {
      case AuthProvider.apple:
        icon = Icons.apple_rounded;
        label = 'Signed in with Apple ID';
        bg = Colors.black;
        fg = Colors.white;
        break;
      case AuthProvider.google:
        icon = Icons.g_mobiledata_rounded;
        label = 'Signed in with Google';
        bg = const Color(0xFF4285F4);
        fg = Colors.white;
        break;
      case AuthProvider.phonePassword:
        icon = Icons.lock_outline_rounded;
        label = 'Phone & Password';
        bg = t.palette.softBg;
        fg = t.palette.text;
        break;
      case AuthProvider.emailPassword:
        icon = Icons.email_outlined;
        label = 'Email & Password';
        bg = t.palette.softBg;
        fg = t.palette.text;
        break;
      case AuthProvider.phoneOtp:
        icon = Icons.sms_outlined;
        label = 'Mobile & SMS OTP';
        bg = t.palette.softBg;
        fg = t.palette.text;
        break;
      case AuthProvider.guest:
        icon = Icons.person_outline_rounded;
        label = 'Guest Preview';
        bg = t.surfaceSubtle;
        fg = t.fgMuted;
        break;
    }

    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
      decoration: BoxDecoration(
        color: bg,
        borderRadius: BorderRadius.circular(999),
      ),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          Icon(icon, size: 14, color: fg),
          const SizedBox(width: 6),
          Text(
            label,
            style: AppTypography.bodySmall(
              color: fg,
            ).copyWith(fontSize: 11, fontWeight: FontWeight.w600),
          ),
        ],
      ),
    );
  }

  Widget _buildAccountTile({
    required AppAppearanceTokens t,
    required IconData icon,
    required String title,
    String? subtitle,
    required VoidCallback onTap,
    Color? titleColor,
    Color? iconColor,
  }) {
    return ListTile(
      onTap: onTap,
      leading: Icon(icon, color: iconColor ?? t.foreground, size: 20),
      title: Text(
        title,
        style: AppTypography.titleSmall(color: titleColor ?? t.foreground),
      ),
      subtitle: subtitle != null
          ? Text(
              subtitle,
              style: AppTypography.bodySmall(
                color: t.fgMuted,
              ).copyWith(fontSize: 11),
            )
          : null,
      trailing: Icon(Icons.chevron_right_rounded, size: 20, color: t.fgSubtle),
      contentPadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 2),
    );
  }
}
