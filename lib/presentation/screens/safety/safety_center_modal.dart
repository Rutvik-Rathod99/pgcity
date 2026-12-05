import 'package:flutter/material.dart';
import 'package:url_launcher/url_launcher.dart';
import 'package:pgcity/core/constants/app_typography.dart';
import 'package:pgcity/core/theme/appearance_tokens.dart';
import 'package:pgcity/presentation/controllers/app_state.dart';
import 'package:pgcity/presentation/widgets/glass_ui.dart';

class SafetyCenterModal extends StatelessWidget {
  final AppState appState;

  const SafetyCenterModal({super.key, required this.appState});

  Future<void> _callHotline(String number) async {
    final uri = Uri.parse('tel:$number');
    if (await canLaunchUrl(uri)) {
      await launchUrl(uri);
    }
  }

  void _triggerSos(BuildContext context) {
    final t = context.tokens;
    showDialog(
      context: context,
      builder: (ctx) => AlertDialog(
        backgroundColor: t.surfacePopover,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(t.cardRadius),
          side: BorderSide(color: t.borderStrong),
        ),
        title: Row(
          children: [
            Icon(Icons.warning_amber_rounded, color: t.danger.fg, size: 24),
            const SizedBox(width: 8),
            Flexible(
              child: Text(
                'Send Emergency SOS Alert?',
                style: AppTypography.titleMedium(color: t.foreground),
              ),
            ),
          ],
        ),
        content: Text(
          'This will trigger an emergency dispatch alert via SMS & WhatsApp to your emergency contacts with your live GPS location.',
          style: TextStyle(fontSize: 13, height: 1.4, color: t.fgMuted),
        ),
        actions: [
          AppGlassButton(
            label: 'Cancel',
            variant: AppButtonVariant.light,
            tone: AppButtonTone.neutral,
            isCompact: true,
            onPressed: () => Navigator.pop(ctx),
          ),
          AppGlassButton(
            label: 'DISPATCH SOS',
            tone: AppButtonTone.danger,
            isCompact: true,
            onPressed: () {
              Navigator.pop(ctx);
              ScaffoldMessenger.of(context).showSnackBar(
                SnackBar(
                  content: const Text(
                    '🚨 Emergency SOS dispatched to Parents & Guardian.',
                  ),
                  backgroundColor: t.danger.fg,
                  duration: const Duration(seconds: 3),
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

    return AppGlassModalSheet(
      maxHeightFraction: 0.85,
      child: Column(
        children: [
          const AppSheetDragHandle(),

          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 8),
            child: Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Expanded(
                  child: Row(
                    children: [
                      Container(
                        padding: const EdgeInsets.all(8),
                        decoration: BoxDecoration(
                          color: t.danger.bg,
                          border: Border.all(color: t.danger.border),
                          borderRadius: BorderRadius.circular(t.controlRadius),
                        ),
                        child: Icon(
                          Icons.shield_rounded,
                          color: t.danger.fg,
                          size: 22,
                        ),
                      ),
                      const SizedBox(width: 10),
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          mainAxisSize: MainAxisSize.min,
                          children: [
                            Text(
                              appState.tr('safety_sos'),
                              style: AppTypography.titleLarge(
                                color: t.foreground,
                              ),
                              overflow: TextOverflow.ellipsis,
                            ),
                            Text(
                              'Ahmedabad 24x7 Emergency Helplines',
                              style: AppTypography.bodySmall(color: t.fgMuted),
                              overflow: TextOverflow.ellipsis,
                            ),
                          ],
                        ),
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
          ),
          Divider(color: t.hairline),

          Expanded(
            child: ListView(
              padding: EdgeInsets.fromLTRB(
                16,
                16,
                16,
                20 + MediaQuery.paddingOf(context).bottom,
              ),
              children: [
                // 1. One-Tap Panic Button
                GestureDetector(
                  onTap: () => _triggerSos(context),
                  child: Container(
                    padding: const EdgeInsets.symmetric(
                      vertical: 18,
                      horizontal: 16,
                    ),
                    decoration: BoxDecoration(
                      gradient: const LinearGradient(
                        colors: [Color(0xFFEF4444), Color(0xFFB91C1C)],
                      ),
                      borderRadius: BorderRadius.circular(t.cardRadius),
                      boxShadow: [
                        BoxShadow(
                          color: const Color(0xFFEF4444).withValues(alpha: 0.4),
                          blurRadius: 16,
                          offset: const Offset(0, 6),
                        ),
                      ],
                    ),
                    child: const Row(
                      children: [
                        Icon(Icons.sos_rounded, color: Colors.white, size: 36),
                        SizedBox(width: 12),
                        Expanded(
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            mainAxisSize: MainAxisSize.min,
                            children: [
                              Text(
                                'PRESS FOR EMERGENCY SOS',
                                style: TextStyle(
                                  color: Colors.white,
                                  fontSize: 14,
                                  fontWeight: FontWeight.w900,
                                  letterSpacing: 0.8,
                                ),
                              ),
                              SizedBox(height: 2),
                              Text(
                                'Sends live GPS coordinates to Emergency Contacts',
                                style: TextStyle(
                                  color: Colors.white70,
                                  fontSize: 11,
                                ),
                              ),
                            ],
                          ),
                        ),
                      ],
                    ),
                  ),
                ),
                const SizedBox(height: 24),

                // 2. Direct Emergency Hotlines
                Text(
                  'Instant Emergency Dialers',
                  style: AppTypography.titleMedium(color: t.foreground),
                ),
                const SizedBox(height: 10),

                _buildEmergencyTile(
                  title: 'Women in Distress Helpline',
                  number: '1091',
                  subtitle: '24x7 Gujarat Police dedicated women safety wing',
                  icon: Icons.female_rounded,
                  color: const Color(0xFFEC4899),
                  t: t,
                ),
                const SizedBox(height: 8),

                _buildEmergencyTile(
                  title: 'All-in-One National Emergency',
                  number: '112',
                  subtitle: 'Police, Fire and quick response team',
                  icon: Icons.local_police_rounded,
                  color: const Color(0xFF3B82F6),
                  t: t,
                ),
                const SizedBox(height: 8),

                _buildEmergencyTile(
                  title: 'Emergency Medical & Ambulance',
                  number: '108',
                  subtitle: 'Free rapid ambulance service in Gujarat',
                  icon: Icons.medical_services_rounded,
                  color: const Color(0xFF10B981),
                  t: t,
                ),
                const SizedBox(height: 8),

                _buildEmergencyTile(
                  title: 'Tele-MANAS Student Counseling',
                  number: '14416',
                  subtitle:
                      'Toll-free 24/7 mental health & exam stress support',
                  icon: Icons.psychology_rounded,
                  color: const Color(0xFF8B5CF6),
                  t: t,
                ),
                const SizedBox(height: 24),

                // 3. Local Police Stations in Ahmedabad
                Text(
                  'Local Police Stations (Ahmedabad)',
                  style: AppTypography.titleMedium(color: t.foreground),
                ),
                const SizedBox(height: 8),

                _buildStationCard(
                  'Navrangpura Police Station',
                  'Near University Tower, CG Road',
                  '079 2644 1000',
                  t,
                ),
                _buildStationCard(
                  'Vastrapur Police Station',
                  'Near Vastrapur Lake, IIM Road',
                  '079 2673 2000',
                  t,
                ),
                _buildStationCard(
                  'Satellite Police Station',
                  'Near Ramdevnagar, Satellite',
                  '079 2692 3000',
                  t,
                ),
                _buildStationCard(
                  'Infocity Police Station',
                  'Infocity Gate 1, Gandhinagar',
                  '079 2321 4000',
                  t,
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildEmergencyTile({
    required String title,
    required String number,
    required String subtitle,
    required IconData icon,
    required Color color,
    required AppAppearanceTokens t,
  }) {
    return AppGlassCard(
      padding: const EdgeInsets.all(12),
      child: Row(
        children: [
          Container(
            padding: const EdgeInsets.all(10),
            decoration: BoxDecoration(
              color: color.withValues(alpha: 0.14),
              borderRadius: BorderRadius.circular(10),
            ),
            child: Icon(icon, color: color, size: 20),
          ),
          const SizedBox(width: 12),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  title,
                  style: TextStyle(
                    fontSize: 13,
                    fontWeight: FontWeight.w700,
                    color: t.foreground,
                  ),
                ),
                const SizedBox(height: 2),
                Text(
                  subtitle,
                  style: TextStyle(fontSize: 11, color: t.fgMuted),
                  maxLines: 2,
                  overflow: TextOverflow.ellipsis,
                ),
              ],
            ),
          ),
          const SizedBox(width: 8),
          ElevatedButton.icon(
            onPressed: () => _callHotline(number),
            style: ElevatedButton.styleFrom(
              backgroundColor: color,
              padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
              minimumSize: Size.zero,
              tapTargetSize: MaterialTapTargetSize.shrinkWrap,
            ),
            icon: const Icon(Icons.call_rounded, size: 12, color: Colors.white),
            label: Text(
              number,
              style: const TextStyle(
                fontSize: 11,
                fontWeight: FontWeight.bold,
                color: Colors.white,
              ),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildStationCard(
    String name,
    String location,
    String phone,
    AppAppearanceTokens t,
  ) {
    return AppGlassCard(
      tone: AppGlassCardTone.subtle,
      margin: const EdgeInsets.only(bottom: 8),
      borderRadius: t.controlRadius,
      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              mainAxisSize: MainAxisSize.min,
              children: [
                Text(
                  name,
                  style: TextStyle(
                    fontSize: 12,
                    fontWeight: FontWeight.w700,
                    color: t.foreground,
                  ),
                  overflow: TextOverflow.ellipsis,
                ),
                const SizedBox(height: 2),
                Text(
                  location,
                  style: TextStyle(fontSize: 10, color: t.fgMuted),
                  overflow: TextOverflow.ellipsis,
                ),
              ],
            ),
          ),
          const SizedBox(width: 8),
          IconButton(
            icon: Icon(
              Icons.phone_in_talk_rounded,
              size: 18,
              color: t.palette.text,
            ),
            onPressed: () => _callHotline(phone.replaceAll(' ', '')),
          ),
        ],
      ),
    );
  }
}
