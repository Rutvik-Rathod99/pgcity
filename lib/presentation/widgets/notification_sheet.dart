import 'package:flutter/material.dart';
import 'package:pgcity/core/constants/app_typography.dart';
import 'package:pgcity/core/theme/appearance_tokens.dart';
import 'package:pgcity/data/models/notification_model.dart';
import 'package:pgcity/presentation/widgets/glass_ui.dart';

class NotificationSheet extends StatelessWidget {
  final List<NotificationModel> notifications;
  final ValueChanged<String> onMarkAsRead;
  final VoidCallback onMarkAllRead;

  const NotificationSheet({
    super.key,
    required this.notifications,
    required this.onMarkAsRead,
    required this.onMarkAllRead,
  });

  @override
  Widget build(BuildContext context) {
    final t = context.tokens;

    return AppGlassModalSheet(
      maxHeightFraction: 0.78,
      padding: EdgeInsets.fromLTRB(
        20,
        4,
        20,
        24 + MediaQuery.paddingOf(context).bottom,
      ),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const AppSheetDragHandle(),
          const SizedBox(height: 8),

          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Text(
                'Notifications',
                style: AppTypography.displaySmall(color: t.foreground),
              ),
              if (notifications.any((n) => !n.isRead))
                AppGlassButton(
                  label: 'Mark all as read',
                  variant: AppButtonVariant.light,
                  isCompact: true,
                  onPressed: onMarkAllRead,
                ),
            ],
          ),
          const SizedBox(height: 12),

          if (notifications.isEmpty)
            Padding(
              padding: const EdgeInsets.symmetric(vertical: 40),
              child: Center(
                child: Column(
                  children: [
                    Icon(
                      Icons.notifications_none_rounded,
                      size: 40,
                      color: t.fgSubtle,
                    ),
                    const SizedBox(height: 8),
                    Text(
                      'No notifications yet',
                      style: AppTypography.titleSmall(color: t.fgMuted),
                    ),
                  ],
                ),
              ),
            )
          else
            Flexible(
              child: ListView.separated(
                shrinkWrap: true,
                itemCount: notifications.length,
                separatorBuilder: (_, _) => const SizedBox(height: 10),
                itemBuilder: (context, index) {
                  final notif = notifications[index];
                  return AppGlassCard(
                    tone: notif.isRead
                        ? AppGlassCardTone.standard
                        : AppGlassCardTone.accent,
                    borderColor: notif.isRead ? t.border : t.palette.softBorder,
                    borderRadius: t.controlRadius + 2,
                    padding: const EdgeInsets.all(12),
                    onTap: () => onMarkAsRead(notif.id),
                    child: Row(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Container(
                          padding: const EdgeInsets.all(8),
                          decoration: BoxDecoration(
                            color: notif.isRead
                                ? t.surfaceSubtle
                                : t.palette.solidBg,
                            shape: BoxShape.circle,
                          ),
                          child: Icon(
                            _getIconForType(notif.type),
                            size: 16,
                            color: notif.isRead
                                ? t.fgMuted
                                : t.palette.solidText,
                          ),
                        ),
                        const SizedBox(width: 12),
                        Expanded(
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text(
                                notif.title,
                                style: AppTypography.titleSmall(
                                  color: t.foreground,
                                ),
                              ),
                              const SizedBox(height: 2),
                              Text(
                                notif.message,
                                style: AppTypography.bodySmall(
                                  color: t.fgMuted,
                                ),
                              ),
                              const SizedBox(height: 4),
                              Text(
                                _formatTimeAgo(notif.createdAt),
                                style: AppTypography.monoLabel(
                                  color: t.fgSubtle,
                                ).copyWith(fontSize: 9),
                              ),
                            ],
                          ),
                        ),
                        if (!notif.isRead)
                          Container(
                            width: 8,
                            height: 8,
                            decoration: BoxDecoration(
                              color: t.palette.solidBg,
                              shape: BoxShape.circle,
                            ),
                          ),
                      ],
                    ),
                  );
                },
              ),
            ),
        ],
      ),
    );
  }

  IconData _getIconForType(NotificationType type) {
    switch (type) {
      case NotificationType.enrollmentSubmitted:
        return Icons.send_rounded;
      case NotificationType.enrollmentAccepted:
        return Icons.check_circle_outline_rounded;
      case NotificationType.enrollmentRejected:
        return Icons.cancel_outlined;
      case NotificationType.availabilityAlert:
        return Icons.notifications_active_rounded;
      case NotificationType.system:
        return Icons.campaign_rounded;
    }
  }

  String _formatTimeAgo(DateTime dt) {
    final diff = DateTime.now().difference(dt);
    if (diff.inMinutes < 60) return '${diff.inMinutes}m ago';
    if (diff.inHours < 24) return '${diff.inHours}h ago';
    return '${diff.inDays}d ago';
  }
}
