import 'dart:async';
import 'package:flutter/material.dart';
import 'package:url_launcher/url_launcher.dart';
import 'package:pgcity/core/constants/app_colors.dart';
import 'package:pgcity/core/constants/app_typography.dart';
import 'package:pgcity/data/models/pg_model.dart';
import 'package:pgcity/presentation/controllers/app_state.dart';
import 'package:pgcity/presentation/widgets/glass_ui.dart';

class ContactUnlockSheet extends StatefulWidget {
  final PGModel pg;
  final AppState appState;

  const ContactUnlockSheet({
    super.key,
    required this.pg,
    required this.appState,
  });

  @override
  State<ContactUnlockSheet> createState() => _ContactUnlockSheetState();
}

class _ContactUnlockSheetState extends State<ContactUnlockSheet> {
  bool _isWatchingAd = false;
  int _adSecondsLeft = 4;
  Timer? _timer;
  late bool _isUnlocked;

  @override
  void initState() {
    super.initState();
    _isUnlocked = widget.appState.isPGUnlocked(widget.pg.id);
  }

  @override
  void dispose() {
    _timer?.cancel();
    super.dispose();
  }

  void _startRewardedAd() {
    setState(() {
      _isWatchingAd = true;
      _adSecondsLeft = 4;
    });

    _timer = Timer.periodic(const Duration(seconds: 1), (timer) {
      if (_adSecondsLeft > 1) {
        setState(() => _adSecondsLeft--);
      } else {
        timer.cancel();
        setState(() {
          _isWatchingAd = false;
          _isUnlocked = true;
        });
        widget.appState.unlockPGContact(widget.pg.id);
      }
    });
  }

  Future<void> _makeCall(String phoneNumber) async {
    final cleaned = phoneNumber.replaceAll(' ', '');
    final uri = Uri.parse('tel:$cleaned');
    if (await canLaunchUrl(uri)) {
      await launchUrl(uri);
    } else if (mounted) {
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(
          content: Text('Dialer: Calling $phoneNumber'),
          backgroundColor: context.tokens.palette.solidBg,
        ),
      );
    }
  }

  Future<void> _openWhatsApp(String phoneNumber) async {
    final cleaned = phoneNumber.replaceAll(RegExp(r'[^\d]'), '');
    final uri = Uri.parse(
      'https://wa.me/$cleaned?text=Hello%2C%20I%20am%20interested%20in%20${Uri.encodeComponent(widget.pg.name)}%20via%20PGCity.',
    );
    if (await canLaunchUrl(uri)) {
      await launchUrl(uri, mode: LaunchMode.externalApplication);
    } else if (mounted) {
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(
          content: Text('WhatsApp message opened for $phoneNumber'),
          backgroundColor: context.tokens.palette.solidBg,
        ),
      );
    }
  }

  @override
  Widget build(BuildContext context) {
    final t = context.tokens;

    return AppGlassModalSheet(
      padding: EdgeInsets.fromLTRB(
        20,
        8,
        20,
        MediaQuery.of(context).padding.bottom + 24,
      ),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment: CrossAxisAlignment.center,
        children: [
          const AppSheetDragHandle(),
          const SizedBox(height: 10),
          Container(
            width: 54,
            height: 54,
            decoration: BoxDecoration(
              color: t.palette.softBg,
              shape: BoxShape.circle,
              border: Border.all(color: t.palette.softBorder),
            ),
            child: Icon(
              Icons.phone_in_talk_rounded,
              color: t.palette.text,
              size: 26,
            ),
          ),
          const SizedBox(height: 14),
          Text(
            'Unlock ${widget.pg.name}\'s Number',
            style: AppTypography.displaySmall(color: t.foreground),
            textAlign: TextAlign.center,
          ),
          const SizedBox(height: 6),
          Text(
            _isUnlocked
                ? 'Verified contact revealed. You can now call or WhatsApp the property manager directly.'
                : 'Watch a short rewarded ad to reveal the contact number, completely free of charge.',
            style: AppTypography.bodyMedium(color: t.fgMuted),
            textAlign: TextAlign.center,
          ),
          const SizedBox(height: 20),
          if (_isWatchingAd) ...[
            AppGlassCard(
              tone: AppGlassCardTone.accent,
              child: SizedBox(
                width: double.infinity,
                child: Column(
                  children: [
                    SizedBox(
                      width: 36,
                      height: 36,
                      child: CircularProgressIndicator(
                        color: t.palette.solidBg,
                        strokeWidth: 3,
                      ),
                    ),
                    const SizedBox(height: 16),
                    Text(
                      'Playing Sponsored Partner Ad...',
                      style: AppTypography.titleSmall(color: t.foreground),
                    ),
                    const SizedBox(height: 4),
                    Text(
                      'Contact unlocks in 00:0$_adSecondsLeft',
                      style: AppTypography.monoBadge(
                        color: t.palette.text,
                      ).copyWith(fontSize: 12),
                    ),
                  ],
                ),
              ),
            ),
            const SizedBox(height: 12),
          ] else if (!_isUnlocked) ...[
            AppGlassButton(
              label: 'Watch Ad to Unlock Contact',
              icon: Icons.play_circle_fill_rounded,
              expand: true,
              onPressed: _startRewardedAd,
            ),
            const SizedBox(height: 10),
            Text(
              'Ads help keep PGCity free for all students & professionals.',
              style: AppTypography.bodySmall(color: t.fgMuted),
              textAlign: TextAlign.center,
            ),
          ],
          if (_isUnlocked) ...[
            AppGlassCard(
              tone: AppGlassCardTone.accent,
              borderColor: t.success.border,
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Row(
                        children: [
                          Icon(
                            Icons.verified_rounded,
                            size: 16,
                            color: t.success.fg,
                          ),
                          const SizedBox(width: 6),
                          Text(
                            'UNLOCKED CONTACT',
                            style: AppTypography.monoBadge(color: t.success.fg),
                          ),
                        ],
                      ),
                      const AppStatusChip(
                        label: 'SAVED',
                        tone: AppStatusTone.success,
                      ),
                    ],
                  ),
                  const SizedBox(height: 12),
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Flexible(
                        child: Text(
                          widget.pg.contactNumber,
                          style: AppTypography.monoPrice(
                            color: t.foreground,
                          ).copyWith(fontSize: 16),
                        ),
                      ),
                      Row(
                        children: [
                          AppGlassButton(
                            label: 'Call',
                            icon: Icons.call_rounded,
                            isCompact: true,
                            tone: AppButtonTone.success,
                            onPressed: () => _makeCall(widget.pg.contactNumber),
                          ),
                          const SizedBox(width: 8),
                          AppGlassButton(
                            label: 'WhatsApp',
                            icon: Icons.chat_bubble_rounded,
                            isCompact: true,
                            variant: AppButtonVariant.bordered,
                            tone: AppButtonTone.success,
                            onPressed: () =>
                                _openWhatsApp(widget.pg.contactNumber),
                          ),
                        ],
                      ),
                    ],
                  ),
                ],
              ),
            ),
          ],
        ],
      ),
    );
  }
}
