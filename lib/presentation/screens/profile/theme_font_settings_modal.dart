import 'package:flutter/material.dart';
import 'package:pgcity/core/constants/app_colors.dart';
import 'package:pgcity/core/constants/app_typography.dart';
import 'package:pgcity/presentation/controllers/app_state.dart';
import 'package:pgcity/presentation/screens/profile/appearance_settings_screen.dart';
import 'package:pgcity/presentation/widgets/glass_ui.dart';

/// Quick Liquid Glass Appearance & Language customizer bottom sheet mirroring
/// SchoolzOk's `/settings` `ProfileAppearanceTab`.
class ThemeFontSettingsModal extends StatelessWidget {
  final AppState appState;

  const ThemeFontSettingsModal({super.key, required this.appState});

  @override
  Widget build(BuildContext context) {
    return ListenableBuilder(
      listenable: appState,
      builder: (context, _) {
        final t = context.tokens;

        return AppGlassModalSheet(
          maxHeightFraction: 0.88,
          padding: EdgeInsets.zero,
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              const AppSheetDragHandle(),
              Padding(
                padding: const EdgeInsets.fromLTRB(20, 4, 10, 10),
                child: Row(
                  children: [
                    Icon(
                      Icons.palette_outlined,
                      size: 20,
                      color: t.palette.text,
                    ),
                    const SizedBox(width: 8),
                    Expanded(
                      child: Text(
                        appState.tr('appearance'),
                        style: AppTypography.titleLarge(color: t.foreground),
                        overflow: TextOverflow.ellipsis,
                      ),
                    ),
                    TextButton(
                      onPressed: () {
                        Navigator.pop(context);
                        Navigator.push(
                          context,
                          MaterialPageRoute(
                            builder: (_) =>
                                AppearanceSettingsScreen(appState: appState),
                          ),
                        );
                      },
                      child: const Text('Full View'),
                    ),
                    IconButton(
                      icon: Icon(Icons.close_rounded, color: t.fgMuted),
                      onPressed: () => Navigator.pop(context),
                    ),
                  ],
                ),
              ),
              Divider(color: t.hairline),
              Flexible(
                child: ListView(
                  padding: EdgeInsets.fromLTRB(
                    16,
                    14,
                    16,
                    MediaQuery.of(context).padding.bottom + 24,
                  ),
                  children: [AppearanceCustomizerView(appState: appState)],
                ),
              ),
            ],
          ),
        );
      },
    );
  }
}
